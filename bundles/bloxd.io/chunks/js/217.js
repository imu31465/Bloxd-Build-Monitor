export const id = 217;
export const ids = [217];
export const modules = {
  41046: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => hx,
      g: () => Kx
    });
    const rx = new Map;

    function Kx(xx, Hx) {
      rx.set(xx, Hx)
    }

    function hx(xx) {
      return xx ? rx.get(xx) : void 0
    }
  },
  42110: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Kx
    });
    var rx = Ox(40550);

    function Kx(xx, Hx, Ox) {
      var Kx, hx, cx, Jx, tx, Sx, Dx;
      const ox = (0, rx.c)(xx, Hx, Ox[0], Ox[1], Ox[2]),
        ix = ox ? null !== (Kx = ox.textCell) && void 0 !== Kx ? Kx : ox.rect.anchor : Ox,
        Xx = Hx(ix[0], ix[1], ix[2]);
      return {
        pos: [Ox[0], Ox[1], Ox[2]],
        noticeboardSpan: ox && {
          width: ox.rect.width,
          height: ox.rect.height
        },
        text: null !== (hx = null === Xx || void 0 === Xx || null === (cx = Xx.persisted) || void 0 === cx || null === (Jx = cx.shared) || void 0 === Jx ? void 0 : Jx.text) && void 0 !== hx ? hx : "",
        textSize: null !== (tx = null === Xx || void 0 === Xx || null === (Sx = Xx.persisted) || void 0 === Sx || null === (Dx = Sx.shared) || void 0 === Dx ? void 0 : Dx.textSize) && void 0 !== tx ? tx : null
      }
    }
  },
  40861: (xx, Hx, Ox) => {
    function rx(xx) {
      switch (xx.kind) {
        case void 0:
        case "flatEmissive":
          return !1;
        case "chevronPath":
        case "furnaceFire":
          return !0
      }
    }
    Ox.d(Hx, {
      e: () => Kx,
      f: () => hx,
      i: () => rx
    });
    const Kx = 4,
      hx = 3
  },
  41556: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Kx,
      h: () => hx
    });
    var rx = Ox(409);
    const Kx = new Set(["bedwars", "bridgeBattle", "buildAFactory2", "classic", "clutch", "containmentBreach", "cooking", "defusal", "frontline", "goalRush", "greenville", "hideseek", "luckyBedwars", "murderMystery", "ninetyNineNights", "oneBlock", "plots", "pvpCiv", "secretSanta", "shooting", "skyIslands", "skyblock", "tsunami"]);
    class hx {
      constructor(xx) {
        this.importGame = xx, this.loads = new Map, this.loaded = new Map
      }
      load(xx) {
        const Hx = (0, rx.Yb)(xx);
        if (!Kx.has(Hx)) return Promise.resolve(void 0);
        let Ox = this.loads.get(Hx);
        return Ox || (Ox = this.importGame(Hx).then((xx => {
          const Ox = xx.default;
          if ("function" !== typeof Ox) throw new Error(`${Hx}'s client code has no default-exported factory`);
          return this.loaded.set(Hx, Ox), Ox
        })).catch((xx => {
          throw this.loads.delete(Hx), xx
        })), this.loads.set(Hx, Ox)), Ox
      }
      loadedFactory(xx) {
        const Hx = (0, rx.Yb)(xx);
        if (!Kx.has(Hx)) return;
        const Ox = this.loaded.get(Hx);
        if (!Ox) throw new Error(`${Hx}'s client code started before it loaded`);
        return Ox
      }
    }
  },
  41549: (xx, Hx, Ox) => {
    function rx(xx, Hx) {
      return Object.values({
        ...xx,
        ...Hx
      }).filter((xx => null !== xx))
    }
    Ox.d(Hx, {
      c: () => rx
    })
  },
  42116: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => cx
    });
    var rx = Ox(10872),
      Kx = Ox(35985),
      hx = Ox(4787);

    function cx(xx) {
      if (xx === rx.c) return 0;
      const Hx = (0, hx.e)(xx);
      if (void 0 !== Hx && Hx <= Kx.MAX_BLOCK_ID) return Hx;
      const Ox = (0, hx.e)(xx.split("|")[0]);
      if (void 0 !== Ox && Ox <= Kx.MAX_BLOCK_ID && (0, Kx.rootMetaDescOf)(Ox) === xx) return Ox;
      throw new Error(`Invalid block name. You sent ${xx}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`)
    }
  },
  41600: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Kx
    });
    var rx = Ox(17);
    class Kx {
      constructor(xx) {
        this.screen = xx, this.hidesHud = !1
      }
      show(xx, Hx) {
        this.screen.setFade(xx.colour, xx.alpha), this.screen.setLetterbox(!0 === Hx.letterbox, xx.alpha < 1), this.setHudHidden(!0 === Hx.hideHud)
      }
      clear() {
        this.screen.clear(), this.setHudHidden(!1)
      }
      setHudHidden(xx) {
        this.hidesHud !== xx && (this.hidesHud = xx, rx.b.set({
          isUiHiddenByCamera: xx
        }))
      }
    }
  },
  41596: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => hx,
      i: () => Kx
    });
    var rx = Ox(39091);

    function Kx(xx) {
      var Hx;
      const Ox = "default" === xx.mode ? "movement" : null !== (Hx = xx.playerFacing) && void 0 !== Hx ? Hx : "movement";
      return "cursor" === Ox ? {
        facing: Ox,
        mouseTurns: null
      } : {
        facing: Ox,
        mouseTurns: "default" !== xx.mode && void 0 !== xx.playerLook ? "look" : "view"
      }
    }

    function hx(xx, Hx, Ox, Kx, hx, cx) {
      return cx.vU = 0, cx.hq = 0, cx.pointedAt = void 0, void 0 !== Kx ? hx ? (cx.pointedAt = Kx, xx) : (0, rx.z)(Kx.heading) : hx ? (cx.vU = Hx, cx.hq = Ox, xx) : (0, rx.z)(xx + Hx)
    }
  },
  41575: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Bx
    });
    var rx = Ox(41579),
      Kx = Ox(39091),
      hx = Ox(39338);

    function cx(xx, Hx, Ox, rx) {
      if (!(rx > 0)) return Hx;
      const Kx = Hx > xx ? Math.min(Hx, xx + Ox / rx) : Math.max(Hx, xx - Ox / rx);
      return Math.abs(Hx - Kx) < 1e-9 ? Hx : Kx
    }
    class Jx {
      constructor() {
        this.phase = null, this.outMs = 0, this.holdMs = 0, this.inMs = 0, this.oq = 0, this.sinceTurnMs = 1 / 0, this.clearMs = 1 / 0, this.waiting = null, this.screen = {
          colour: rx.e,
          alpha: 0
        }
      }
      getScreen() {
        return this.screen
      }
      fadeOut(xx) {
        !this.isGoingOut() && this.sinceTurnMs < rx.j.minFadeTurnMs ? this.waiting = {
          turn: "out",
          transition: xx
        } : (this.waiting = null, this.startOut(xx))
      }
      fadeIn(xx) {
        this.isGoingOut() ? this.sinceTurnMs < rx.j.minFadeTurnMs ? this.waiting = {
          turn: "in",
          minMs: xx
        } : (this.waiting = null, this.startIn(xx)) : this.waiting = null
      }
      advance(xx) {
        const Hx = this.waiting;
        if (null === Hx) return this.step(xx);
        const Ox = rx.j.minFadeTurnMs - this.sinceTurnMs;
        if (Ox > xx) return this.step(xx);
        const Kx = this.step(Ox);
        return this.waiting = null, "out" === Hx.turn ? this.startOut(Hx.transition) : this.startIn(Hx.minMs), this.step(xx - Ox) || Kx
      }
      isGoingOut() {
        return "out" === this.phase || "hold" === this.phase
      }
      startOut(xx) {
        ("in" === this.phase || null === this.phase && this.clearMs < rx.j.minFadeTurnMs) && (this.sinceTurnMs = 0), this.phase = "out", 0 === this.screen.alpha && (this.screen.colour = xx.colour), this.outMs = xx.outMs, this.holdMs = xx.holdMs, this.inMs = xx.inMs
      }
      startIn(xx) {
        this.isGoingOut() && (this.sinceTurnMs = 0), this.phase = "in", this.inMs = Math.max(xx, this.inMs)
      }
      step(xx) {
        const Hx = this.screen;
        this.sinceTurnMs += xx, null === this.phase && (this.clearMs += xx);
        let Ox = !1,
          Kx = xx;
        if ("out" === this.phase) {
          const rx = (1 - Hx.alpha) * this.outMs;
          if (Hx.alpha = cx(Hx.alpha, 1, xx, this.outMs), Hx.alpha < 1) return !1;
          this.phase = "hold", this.oq = 0, Kx = Math.max(0, xx - rx), Ox = !0
        }
        let hx = xx;
        if ("hold" === this.phase) {
          this.oq += Kx;
          const xx = Math.min(this.oq - this.holdMs, this.sinceTurnMs - rx.j.minFadeTurnMs);
          if (xx < 0 || Ox) return Ox;
          this.phase = "in", this.sinceTurnMs = xx, hx = xx
        }
        return "in" === this.phase && (Hx.alpha = cx(Hx.alpha, 0, hx, this.inMs), Hx.alpha <= 0 && (this.phase = null, this.clearMs = 0)), Ox
      }
    }
    var tx = Ox(41570),
      Sx = Ox(41588),
      Dx = Ox(2282),
      ox = Ox(39031);

    function ix(xx, Hx) {
      for (let Ox = 0; Ox < Hx.length; Ox++) Hx[Ox] = xx[Ox]
    }

    function Xx(xx, Hx) {
      var Ox;
      return null !== (Ox = xx.fov) && void 0 !== Ox ? Ox : Hx.getDefaultFov()
    }

    function Ix(xx, Hx, Ox, rx, Kx) {
      const hx = 2 / rx,
        cx = Math.exp(-hx * Kx);
      for (let Jx = 0; Jx < xx.length; Jx++) {
        const rx = xx[Jx] - Ox[Jx],
          tx = (Hx[Jx] + hx * rx) * Kx;
        xx[Jx] = Ox[Jx] + (rx + tx) * cx, Hx[Jx] = (Hx[Jx] - hx * tx) * cx
      }
    }
    class jx {
      constructor(xx, Hx, Ox, rx) {
        var hx, cx, Jx, tx, Sx;
        this.settings = xx, this.Ki = Hx, this.targets = Ox, this.base = void 0, this.closestDistance = void 0, this.furthestDistance = void 0, this.goal = void 0, this.framedTargets = !1, this.smoothed = [0, 0, 0, 0, 0, 0], this.sN = [0, 0, 0, 0, 0, 0], this.started = !1, this.angles = {
          heading: 0,
          pitch: 0
        }, this.points = [], this.forward = [0, 0, 0], this.base = {
          heading: (0, Kx.z)((0, Dx.n)(null !== (hx = xx.viewHeading) && void 0 !== hx ? hx : 0)),
          pitch: (0, Kx.i)((0, Dx.n)(null !== (cx = xx.viewElevation) && void 0 !== cx ? cx : 45))
        }, this.closestDistance = null !== (Jx = xx.closestDistance) && void 0 !== Jx ? Jx : Math.min(6, null !== (tx = xx.furthestDistance) && void 0 !== tx ? tx : 1 / 0), this.furthestDistance = null !== (Sx = xx.furthestDistance) && void 0 !== Sx ? Sx : Math.max(64, this.closestDistance);
        const ox = (0, Kx.f)(this.base.heading, this.base.pitch, this.forward),
          ix = rx.position,
          Xx = this.closestDistance;
        this.goal = [ix[0] + ox[0] * Xx, ix[1] + ox[1] * Xx, ix[2] + ox[2] * Xx, Xx, this.base.heading, this.base.pitch]
      }
      update(xx, Hx, Ox) {
        var rx, hx;
        this.placeGoal(null !== (rx = this.settings.fov) && void 0 !== rx ? rx : this.Ki.getBaseFov()), this.goal[4] = (0, Kx.F)(this.smoothed[4], this.base.heading), this.goal[5] = this.base.pitch;
        const cx = null !== (hx = this.settings.smoothMs) && void 0 !== hx ? hx : 400;
        !this.started || cx < 1 ? (ix(this.goal, this.smoothed), this.sN.fill(0), this.started = !0) : Ix(this.smoothed, this.sN, this.goal, cx, xx), this.angles.heading = this.smoothed[4], this.angles.pitch = (0, Kx.i)(this.smoothed[5]), Hx.apply(this.angles, Ox);
        const Jx = (0, Kx.f)(Ox.heading, Ox.pitch, this.forward);
        for (let Kx = 0; Kx < 3; Kx++) Ox.position[Kx] = this.smoothed[Kx] - Jx[Kx] * this.smoothed[3];
        Ox.fov = Xx(this.settings, this.Ki)
      }
      continueFrom(xx) {
        xx instanceof jx && (ix(xx.goal, this.goal), ix(xx.smoothed, this.smoothed), ix(xx.sN, this.sN), this.framedTargets = xx.framedTargets, this.started = xx.started)
      }
      reset() {
        this.sN.fill(0), this.started = !1
      }
      placeGoal(xx) {
        var Hx;
        let Ox = 0;
        for (const Dx of this.settings.targets) {
          const xx = this.targets.currentAimPoint(Dx);
          xx && (0, tx.i)(xx, this.pointAt(Ox++))
        }
        if (Ox > 0) this.framedTargets = !0;
        else if (!this.framedTargets) {
          const xx = this.targets.aimPoint(this.Ki.localPlayerId);
          xx && (0, tx.i)(xx, this.pointAt(Ox++))
        }
        const rx = this.goal;
        if (0 === Ox) return void(rx[3] = this.withinDistances(rx[3]));
        for (let tx = 0; tx < 3; tx++) {
          let xx = 1 / 0,
            Hx = -1 / 0;
          for (let rx = 0; rx < Ox; rx++) xx = Math.min(xx, this.points[rx][tx]), Hx = Math.max(Hx, this.points[rx][tx]);
          rx[tx] = (xx + Hx) / 2
        }
        let Kx = 0;
        for (let tx = 0; tx < Ox; tx++) {
          const xx = this.points[tx];
          Kx = Math.max(Kx, Math.hypot(xx[0] - rx[0], xx[1] - rx[1], xx[2] - rx[2]))
        }
        const hx = Math.tan((0, Dx.n)(xx) / 2),
          cx = Math.atan(hx * (!0 === this.settings.letterbox ? ox.g : 1)),
          Jx = Math.atan(hx * this.Ki.getAspectRatio()),
          Sx = (Kx + (null !== (Hx = this.settings.padding) && void 0 !== Hx ? Hx : 2)) / Math.sin(Math.min(cx, Jx));
        rx[3] = this.withinDistances(Sx)
      }
      withinDistances(xx) {
        return Math.min(this.furthestDistance, Math.max(this.closestDistance, xx))
      }
      pointAt(xx) {
        return xx === this.points.length && this.points.push([0, 0, 0]), this.points[xx]
      }
    }
    class Nx {
      constructor(xx) {
        this.limits = xx, this.yawOffset = 0, this.pitchOffset = 0, this.YN = 0, this.pointedAt = null
      }
      continueFrom(xx) {
        this.limits && (this.yawOffset = xx.yawOffset, this.pitchOffset = xx.pitchOffset, this.YN = xx.YN)
      }
      update(xx, Hx) {
        const Ox = this.limits;
        if (!Ox) return;
        const rx = Number.isFinite(Hx.vU) ? Hx.vU : 0,
          Kx = Number.isFinite(Hx.hq) ? Hx.hq : 0;
        if (Hx.pointedAt) this.YN = 0, this.pointedAt = {
          heading: Hx.pointedAt.heading,
          pitch: Hx.pointedAt.pitch
        };
        else if (0 !== rx || 0 !== Kx) this.YN = 0, this.yawOffset += rx, this.pitchOffset += Kx;
        else {
          const Hx = Math.max(0, this.YN + xx - 200) - Math.max(0, this.YN - 200);
          if (this.YN += xx, void 0 !== Ox.returnMs && Hx > 0) {
            const xx = Ox.returnMs > 0 ? Math.exp(-3 * Hx / Ox.returnMs) : 0;
            this.yawOffset *= xx, this.pitchOffset *= xx
          }
        }
        this.clampOffsets(Ox)
      }
      clampOffsets(xx) {
        if (xx.maxYaw >= 180) this.yawOffset = (0, Kx.B)(0, this.yawOffset);
        else {
          const Hx = (0, Dx.n)(xx.maxYaw);
          this.yawOffset = Math.max(-Hx, Math.min(Hx, this.yawOffset))
        }
        const Hx = (0, Dx.n)(xx.maxPitch);
        this.pitchOffset = Math.max(-Hx, Math.min(Hx, this.pitchOffset))
      }
      apply(xx, Hx) {
        this.pointedAt && this.limits && (this.yawOffset = (0, Kx.B)(xx.heading, this.pointedAt.heading), this.pitchOffset = this.pointedAt.pitch - xx.pitch, this.pointedAt = null, this.clampOffsets(this.limits));
        const Ox = (0, Kx.i)(xx.pitch + this.pitchOffset);
        this.pitchOffset = Ox - xx.pitch, Hx.heading = (0, Kx.z)(xx.heading + this.yawOffset), Hx.pitch = Ox
      }
      unapply(xx, Hx) {
        Hx.heading = (0, Kx.z)(xx.heading - this.yawOffset), Hx.pitch = (0, Kx.i)(xx.pitch - this.pitchOffset)
      }
    }
    const Ax = 1e-6;

    function fx(xx) {
      return Math.sqrt(xx[0] * xx[0] + xx[1] * xx[1] + xx[2] * xx[2])
    }

    function Tx(xx, Hx, Ox, rx, Kx) {
      const hx = Kx * Kx,
        cx = hx * Kx;
      return (2 * cx - 3 * hx + 1) * xx + (cx - 2 * hx + Kx) * Hx + (-2 * cx + 3 * hx) * Ox + (cx - hx) * rx
    }

    function ax(xx, Hx, Ox, rx, Kx) {
      const hx = Kx * Kx;
      return (6 * hx - 6 * Kx) * xx + (3 * hx - 4 * Kx + 1) * Hx + (-6 * hx + 6 * Kx) * Ox + (3 * hx - 2 * Kx) * rx
    }

    function Px(xx, Hx) {
      const Ox = Hx[0] - xx[0],
        rx = Hx[1] - xx[1],
        Kx = Hx[2] - xx[2];
      return Math.sqrt(Ox * Ox + rx * rx + Kx * Kx)
    }

    function zx(xx, Hx, Ox, rx, Kx, hx) {
      for (let cx = 0; cx < 3; cx++) hx[cx] = Kx ? xx[cx] * rx : Ox[cx] - Hx[cx];
      return Kx && function(xx, Hx) {
        const Ox = fx(xx);
        if (Ox > Hx) {
          const rx = Hx / Ox;
          xx[0] *= rx, xx[1] *= rx, xx[2] *= rx
        }
      }(hx, 3 * Px(Hx, Ox)), hx
    }

    function Wx(xx, Hx, Ox, rx) {
      for (let Kx = 0; Kx < 3; Kx++) rx[Kx] = 6 * (Hx[Kx] - xx[Kx]) - 2 * Ox[Kx];
      if (fx(rx) < Ax)
        for (let Kx = 0; Kx < 3; Kx++) rx[Kx] = Hx[Kx] - xx[Kx];
      return rx
    }

    function Yx(xx, Hx) {
      return [2 * Hx[0] - xx[0], 2 * Hx[1] - xx[1], 2 * Hx[2] - xx[2]]
    }

    function Fx(xx, Hx, Ox, rx, Kx, hx, cx) {
      if (!hx && !cx) return 0;
      const Jx = hx ? xx : 2 * Hx - Ox,
        tx = cx ? Ox : 2 * Hx - xx,
        Sx = hx ? rx : Kx,
        Dx = cx ? Kx : rx,
        ox = (Hx - Jx) / Sx,
        ix = (tx - Hx) / Dx;
      if (ox * ix <= 0) return 0;
      const Xx = (tx - Jx) / (Sx + Dx),
        Ix = 3 * Math.min(Math.abs(ox), Math.abs(ix));
      return Math.max(-Ix, Math.min(Ix, Xx))
    }

    function ux(xx, Hx, Ox, rx, Kx, hx, cx) {
      const {
        u: Jx,
        segmentMs: tx
      } = xx;
      if (!xx.curved) return Ox + (rx - Ox) * Jx;
      return Tx(Ox, Fx(Hx, Ox, rx, xx.beforeMs, tx, hx, !0) * tx, rx, Fx(Ox, rx, Kx, tx, xx.afterMs, !0, cx) * tx, Jx)
    }

    function dx(xx) {
      return Math.abs(xx.pitch) >= Kx.b
    }
    class Gx {
      constructor(xx, Hx, Ox, rx, Kx) {
        this.nodes = xx, this.prevNodes = Ox, this.nextNodes = rx, this.tangents = void 0, this.derivative = [0, 0, 0], this.beforeAngles = {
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
        }, this.tangents = xx.map(((xx, Ox) => this.nodeTangent(Hx, Kx, Ox)))
      }
      sample(xx, Hx, Ox) {
        const {
          index: rx,
          toIndex: hx,
          segmentMs: cx,
          curved: Jx
        } = xx, tx = this.fromAngles, Sx = this.toAngles, Dx = this.nodeAngles(rx, Ox.position, Hx, tx), ox = this.nodeAngles(hx, Ox.position, Hx, Sx);
        if (cx > 0 && "aim" !== Dx && "aim" !== ox && this.liveTangent(xx, tx)) return Ox.heading = (0, Kx.z)(tx.heading), void(Ox.pitch = tx.pitch);
        if ("none" === Dx && "none" === ox) return;
        !Jx && cx > 0 && ("tangent" === Dx && this.liveTangent(xx, tx), "tangent" === ox && this.liveTangent(xx, Sx)), "none" === Dx ? (0, Kx.k)(Sx, tx) : "none" === ox && (0, Kx.k)(tx, Sx);
        const ix = Jx && xx.beforeIndex >= 0 && "none" !== this.nodeAngles(xx.beforeIndex, Ox.position, Hx, this.beforeAngles),
          Xx = Jx && xx.afterIndex >= 0 && "none" !== this.nodeAngles(xx.afterIndex, Ox.position, Hx, this.afterAngles),
          Ix = (0, Kx.F)(tx.heading, Sx.heading),
          jx = ux(xx, ix ? (0, Kx.F)(tx.heading, this.beforeAngles.heading) : 0, tx.heading, Ix, Xx ? (0, Kx.F)(Ix, this.afterAngles.heading) : 0, ix, Xx);
        Ox.heading = (0, Kx.z)(jx), Ox.pitch = (0, Kx.i)(ux(xx, this.beforeAngles.pitch, tx.pitch, Sx.pitch, this.afterAngles.pitch, ix, Xx))
      }
      nodeAngles(xx, Hx, Ox, rx) {
        const Kx = this.rawNodeAngles(xx, Hx, Ox, rx);
        return "none" !== Kx && dx(rx) && !this.borrowHeading(this.prevNodes[xx], Hx, Ox, rx) && this.borrowHeading(this.nextNodes[xx], Hx, Ox, rx), Kx
      }
      borrowHeading(xx, Hx, Ox, rx) {
        const Kx = this.borrowedAngles;
        return !(xx < 0 || "none" === this.rawNodeAngles(xx, Hx, Ox, Kx) || dx(Kx)) && (rx.heading = Kx.heading, !0)
      }
      rawNodeAngles(xx, Hx, Ox, rx) {
        const hx = this.nodes[xx].keyframe;
        if (hx.lookDirection) return (0, Kx.o)(hx.lookDirection, rx), "aim";
        if (void 0 !== hx.lookAt) {
          const xx = Ox(hx.lookAt);
          if (xx) return (0, Kx.x)(Hx, xx, rx), "aim"
        }
        const cx = this.tangents[xx];
        return cx ? ((0, Kx.k)(cx, rx), "tangent") : "none"
      }
      liveTangent(xx, Hx) {
        const Ox = this.nodes[xx.index].position,
          rx = this.nodes[xx.toIndex].position,
          hx = this.derivative;
        for (let Kx = 0; Kx < 3; Kx++) hx[Kx] = ax(Ox[Kx], xx.fromTangent[Kx], rx[Kx], xx.toTangent[Kx], xx.u);
        return fx(hx) > 1e-9 ? ((0, Kx.o)(hx, Hx), !0) : !(Px(Ox, rx) < Ax) && ((0, Kx.o)(Wx(Ox, rx, xx.u < .5 ? xx.toTangent : xx.fromTangent, hx), Hx), !0)
      }
      nodeTangent(xx, Hx, Ox) {
        var rx;
        const hx = xx[Ox];
        if (fx(hx) > 1e-9) return (0, Kx.o)(hx, {
          heading: 0,
          pitch: 0
        });
        const cx = null !== (rx = this.restDirectionTo(Ox, Ox + 1, xx, Hx)) && void 0 !== rx ? rx : this.restDirectionTo(Ox, Ox - 1, xx, Hx);
        return cx ? (0, Kx.o)(cx, {
          heading: 0,
          pitch: 0
        }) : null
      }
      restDirectionTo(xx, Hx, Ox, rx) {
        const Kx = this.nodes[xx],
          hx = this.nodes[Hx];
        if (!hx || Px(Kx.position, hx.position) < Ax) return null;
        const [cx, Jx] = Hx > xx ? [Kx, hx] : [hx, Kx], tx = zx(Ox[Hx], cx.position, Jx.position, Jx.timeMs - cx.timeMs, rx, [0, 0, 0]);
        return Wx(cx.position, Jx.position, tx, [0, 0, 0])
      }
    }

    function bx(xx, Hx) {
      const Ox = xx.lookDirection || Hx.lookDirection ? function(xx, Hx) {
        if (!xx || !Hx) return xx === Hx;
        const Ox = fx(xx),
          rx = fx(Hx);
        return Math.hypot(xx[0] / Ox - Hx[0] / rx, xx[1] / Ox - Hx[1] / rx, xx[2] / Ox - Hx[2] / rx) < Ax
      }(xx.lookDirection, Hx.lookDirection) : (rx = xx.lookAt, Kx = Hx.lookAt, "object" !== typeof rx || "object" !== typeof Kx ? rx === Kx : Px(rx, Kx) < Ax);
      var rx, Kx;
      return Px(xx.position, Hx.position) < Ax && xx.fov === Hx.fov && Ox
    }
    class Mx {
      constructor(xx, Hx, Ox) {
        if (this.smooth = Hx, this.nodes = void 0, this.velocities = void 0, this.prevNodes = void 0, this.nextNodes = void 0, this.prevGaps = void 0, this.nextGaps = void 0, this.loopMs = void 0, this.aim = void 0, this.segment = {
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
          }, 0 === xx.length) throw new Error("A camera path needs at least one keyframe");
        for (let hx = 1; hx < xx.length; hx++)
          if (!(xx[hx].timeMs > xx[hx - 1].timeMs)) throw new Error("Camera path keyframe times must strictly increase");
        this.nodes = xx.map((xx => {
          var Hx;
          return {
            timeMs: xx.timeMs,
            position: [...xx.position],
            keyframe: xx,
            easing: (0, hx.q)(null !== (Hx = xx.easing) && void 0 !== Hx ? Hx : "linear")
          }
        }));
        const rx = this.nodes[0],
          Kx = this.nodes[this.nodes.length - 1],
          cx = Ox && this.nodes.length > 1;
        cx && !bx(rx.keyframe, Kx.keyframe) && this.nodes.push({
          ...rx,
          timeMs: Kx.timeMs + (Kx.timeMs - rx.timeMs) / (this.nodes.length - 1)
        }), this.loopMs = cx ? this.nodes[this.nodes.length - 1].timeMs - rx.timeMs : 0, this.prevNodes = this.nodes.map(((xx, Hx) => this.neighbour(Hx, -1))), this.nextNodes = this.nodes.map(((xx, Hx) => this.neighbour(Hx, 1))), this.prevGaps = this.prevNodes.map(((xx, Hx) => xx >= 0 ? this.gapMs(Hx, -1) : 0)), this.nextGaps = this.nextNodes.map(((xx, Hx) => xx >= 0 ? this.gapMs(Hx, 1) : 0)), this.velocities = this.nodes.map(((xx, Hx) => {
          const Ox = this.prevNodes[Hx],
            rx = this.nextNodes[Hx];
          return function(xx, Hx, Ox, rx, Kx, hx) {
            if (hx[0] = 0, hx[1] = 0, hx[2] = 0, !xx && !Ox) return hx;
            const cx = null !== xx && void 0 !== xx ? xx : Yx(null !== Ox && void 0 !== Ox ? Ox : Hx, Hx),
              Jx = null !== Ox && void 0 !== Ox ? Ox : Yx(null !== xx && void 0 !== xx ? xx : Hx, Hx),
              tx = xx ? rx : Kx,
              Sx = Ox ? Kx : rx,
              Dx = Px(cx, Hx),
              ox = Px(Hx, Jx);
            if (Dx < Ax || ox < Ax) return hx;
            const ix = Math.sqrt(Dx),
              Xx = Math.sqrt(ox),
              Ix = (ix + Xx) / (tx + Sx);
            for (let jx = 0; jx < 3; jx++) {
              const xx = (Hx[jx] - cx[jx]) / ix - (Jx[jx] - cx[jx]) / (ix + Xx) + (Jx[jx] - Hx[jx]) / Xx;
              hx[jx] = xx * Ix
            }
            return hx
          }(Ox >= 0 ? this.nodes[Ox].position : null, xx.position, rx >= 0 ? this.nodes[rx].position : null, this.prevGaps[Hx], this.nextGaps[Hx], [0, 0, 0])
        })), this.aim = new Gx(this.nodes, this.velocities, this.prevNodes, this.nextNodes, Hx)
      }
      sample(xx, Hx, Ox, rx) {
        const Kx = this.findSegment(this.pathTime(xx));
        this.samplePosition(Kx, rx.position), this.aim.sample(Kx, Hx, rx);
        const {
          beforeIndex: hx,
          afterIndex: cx
        } = Kx;
        rx.fov = ux(Kx, hx >= 0 ? this.fovAt(hx, Ox) : 0, this.fovAt(Kx.index, Ox), this.fovAt(Kx.toIndex, Ox), cx >= 0 ? this.fovAt(cx, Ox) : 0, hx >= 0, cx >= 0)
      }
      pathTime(xx) {
        const Hx = this.nodes[0].timeMs;
        if (this.loopMs <= 0 || xx <= Hx) return xx;
        const Ox = xx - Hx;
        return Hx + Ox - this.loopMs * Math.floor(Ox / this.loopMs)
      }
      findSegment(xx) {
        const Hx = this.nodes,
          Ox = this.segment;
        let rx = Ox.index;
        for (xx < Hx[rx].timeMs && (rx = 0); rx < Hx.length - 2 && Hx[rx + 1].timeMs <= xx;) rx++;
        const Kx = Math.min(rx + 1, Hx.length - 1),
          cx = Hx[Kx].timeMs - Hx[rx].timeMs;
        return Ox.index = rx, Ox.toIndex = Kx, Ox.segmentMs = cx, Ox.u = cx > 0 ? (0, hx.m)((xx - Hx[rx].timeMs) / cx, Hx[rx].easing) : 1, Ox.curved = this.smooth && cx > 0, Ox.beforeIndex = this.prevNodes[rx], Ox.afterIndex = this.nextNodes[Kx], Ox.beforeMs = this.prevGaps[rx], Ox.afterMs = this.nextGaps[Kx], Ox
      }
      samplePosition(xx, Hx) {
        const {
          fromTangent: Ox,
          toTangent: rx,
          curved: Kx
        } = xx, hx = this.nodes[xx.index].position, cx = this.nodes[xx.toIndex].position;
        zx(this.velocities[xx.index], hx, cx, xx.segmentMs, Kx, Ox), zx(this.velocities[xx.toIndex], hx, cx, xx.segmentMs, Kx, rx);
        const Jx = xx.u;
        for (let tx = 0; tx < 3; tx++) Hx[tx] = Kx ? Tx(hx[tx], Ox[tx], cx[tx], rx[tx], Jx) : hx[tx] + (cx[tx] - hx[tx]) * Jx
      }
      fovAt(xx, Hx) {
        var Ox;
        return null !== (Ox = this.nodes[xx].keyframe.fov) && void 0 !== Ox ? Ox : Hx
      }
      neighbour(xx, Hx) {
        const Ox = this.nodes.length - 1,
          rx = xx + Hx;
        return rx >= 0 && rx <= Ox ? rx : this.loopMs <= 0 || Ox < 2 ? -1 : rx < 0 ? Ox - 1 : 1
      }
      gapMs(xx, Hx) {
        const Ox = this.nodes.length - 1;
        if (1 === Hx) {
          const Hx = xx === Ox ? 0 : xx;
          return this.nodes[Hx + 1].timeMs - this.nodes[Hx].timeMs
        }
        const rx = 0 === xx ? Ox : xx;
        return this.nodes[rx].timeMs - this.nodes[rx - 1].timeMs
      }
    }

    function Qx(xx, Hx, Ox) {
      return null !== Ox && Number.isFinite(Ox) ? (xx.set(Hx, Ox), Ox) : xx.get(Hx)
    }
    class mx {
      constructor(xx) {
        this.Ki = xx, this.lastFeet = new Map, this.lastAimPoints = new Map, this.lastHeadings = new Map, this.lastPitches = new Map, this.lastLookHeadings = new Map, this.readFeet = void 0, this.readAimPoint = void 0, this.readFeet = Hx => xx.getEntityPosition(Hx), this.readAimPoint = Hx => xx.getEntityAimPoint(Hx)
      }
      aimPoint(xx) {
        return "string" !== typeof xx ? (0, tx.r)(xx, 3) ? xx : null : this.resolve(xx, this.readAimPoint, this.lastAimPoints)
      }
      currentAimPoint(xx) {
        const Hx = "string" === typeof xx ? this.Ki.getEntityAimPoint(xx) : xx;
        return Hx && (0, tx.r)(Hx, 3) ? Hx : null
      }
      feetPosition(xx) {
        return this.resolve(xx, this.readFeet, this.lastFeet)
      }
      heading(xx) {
        const Hx = Qx(this.lastHeadings, xx, this.Ki.getEntityHeading(xx));
        return void 0 !== Hx ? Hx : xx === this.Ki.localPlayerId ? 0 : this.heading(this.Ki.localPlayerId)
      }
      pitch(xx) {
        var Hx;
        return null !== (Hx = Qx(this.lastPitches, xx, this.Ki.getEntityPitch(xx))) && void 0 !== Hx ? Hx : 0
      }
      lookHeading(xx) {
        var Hx;
        return null !== (Hx = Qx(this.lastLookHeadings, xx, this.Ki.getEntityLookHeading(xx))) && void 0 !== Hx ? Hx : this.heading(xx)
      }
      resolve(xx, Hx, Ox) {
        const rx = Hx(xx);
        let Kx = Ox.get(xx);
        return rx && (0, tx.r)(rx, 3) ? (Kx || (Kx = [0, 0, 0], Ox.set(xx, Kx)), Kx[0] = rx[0], Kx[1] = rx[1], Kx[2] = rx[2], Kx) : Kx || (xx === this.Ki.localPlayerId ? null : this.resolve(this.Ki.localPlayerId, Hx, Ox))
      }
    }
    const sx = 20 * Math.PI / 180,
      nx = Math.cos(sx);
    class lx {
      constructor() {
        this.distance = -1, this.nearest = new Float64Array(8).fill(1 / 0), this.nearestDir = new Float64Array(24), this.slice = 0, this.sliceLeftMs = 50
      }
      update(xx, Hx, Ox, rx) {
        this.advance(rx);
        const Kx = this.slice;
        xx < Hx && (xx < this.nearest[Kx] || !this.holdsAlong(Kx, Ox)) && (this.nearest[Kx] = xx, this.nearestDir.set(Ox, 3 * Kx));
        let hx = Math.min(xx, Hx);
        for (let tx = 0; tx < 8; tx++) this.nearest[tx] < hx && this.holdsAlong(tx, Ox) && (hx = this.nearest[tx]);
        const cx = this.distance,
          Jx = cx < 0 || hx <= cx ? hx : hx + (cx - hx) * Math.exp(-rx / 150);
        return Hx - Jx < .001 ? (this.reset(), Hx) : (this.distance = Jx, Jx)
      }
      reset() {
        this.distance = -1, this.clearHold()
      }
      xR(xx) {
        this.distance = xx.distance, this.nearest.set(xx.nearest), this.nearestDir.set(xx.nearestDir), this.slice = xx.slice, this.sliceLeftMs = xx.sliceLeftMs
      }
      clearHold() {
        this.nearest.fill(1 / 0), this.slice = 0, this.sliceLeftMs = 50
      }
      holdsAlong(xx, Hx) {
        const Ox = 3 * xx;
        return Hx[0] * this.nearestDir[Ox] + Hx[1] * this.nearestDir[Ox + 1] + Hx[2] * this.nearestDir[Ox + 2] >= nx
      }
      advance(xx) {
        if (xx >= 400) this.clearHold();
        else
          for (this.sliceLeftMs -= xx; this.sliceLeftMs <= 0;) this.slice = (this.slice + 1) % 8, this.nearest[this.slice] = 1 / 0, this.sliceLeftMs += 50
      }
    }

    function ex(xx) {
      return {
        heading: xx.heading,
        pitch: xx.pitch
      }
    }

    function px(xx, Hx) {
      Number.isFinite(xx.heading) && Number.isFinite(xx.pitch) || (0, Kx.k)(Hx, xx)
    }

    function Ex(xx, Hx, Ox, rx, hx) {
      if (Hx) return void(0, Kx.o)(Hx, hx);
      const cx = rx.aimPoint(Ox);
      cx && (0, Kx.x)(xx, cx, hx)
    }
    class Rx {
      constructor(xx, Hx, Ox, rx) {
        this.settings = xx, this.Ki = Hx, this.targets = Ox, this.base = void 0, this.base = ex(rx)
      }
      update(xx, Hx, Ox) {
        var rx;
        const Kx = this.settings;
        (0, tx.i)(Kx.position, Ox.position), Ex(Kx.position, Kx.lookDirection, null !== (rx = Kx.lookAt) && void 0 !== rx ? rx : this.Ki.localPlayerId, this.targets, this.base), Hx.apply(this.base, Ox), Ox.fov = Xx(Kx, this.Ki)
      }
      continueFrom(xx) {
        xx instanceof Rx && (0, Kx.k)(xx.base, this.base)
      }
      reset(xx) {
        px(this.base, xx)
      }
    }
    class Ux {
      constructor(xx, Hx, Ox, rx) {
        this.settings = xx, this.Ki = Hx, this.targets = Ox, this.base = void 0, this.goal = void 0, this.lastFeet = [0, 0, 0], this.foundFeet = !1, this.smoothed = [0, 0, 0], this.sN = [0, 0, 0], this.started = !1, this.pull = new lx, this.toCamera = [0, 0, 0], this.aimOrigin = [0, 0, 0], this.eyeHeading = NaN, this.eyePitch = NaN, this.base = ex(rx), this.goal = [...rx.position]
      }
      update(xx, Hx, Ox) {
        var rx, hx;
        const cx = this.settings,
          Jx = null !== (rx = cx.target) && void 0 !== rx ? rx : this.Ki.localPlayerId,
          Sx = this.targets.feetPosition(Jx),
          Dx = "eye" === cx.anchor;
        let ox = !1;
        var ix;
        Sx && (ox = this.foundFeet && Px(this.lastFeet, Sx) > 32 + .1 * xx, (0, tx.i)(Sx, this.lastFeet), this.foundFeet = !0, this.placeGoal(null !== (ix = Dx ? this.targets.aimPoint(Jx) : null) && void 0 !== ix ? ix : Sx, Jx));
        const jx = null !== (hx = cx.smoothMs) && void 0 !== hx ? hx : 0;
        !this.started || jx < 1 || ox ? ((0, tx.i)(this.goal, this.smoothed), this.sN.fill(0), this.started = !0) : Ix(this.smoothed, this.sN, this.goal, jx, xx), ox && this.pull.reset(), (0, tx.i)(this.smoothed, Ox.position);
        const Nx = !0 === cx.avoidTerrain ? this.pullIn(Jx, xx, Ox) : 1;
        let Ax = this.goal;
        if ("target" === cx.offsetSpace) Ax = Ox.position;
        else if (Nx < 1) {
          Ax = this.aimOrigin;
          for (let xx = 0; xx < 3; xx++) Ax[xx] = Ox.position[xx] + (this.goal[xx] - this.smoothed[xx]) * Nx
        }
        if (Dx && !cx.lookDirection && void 0 === cx.lookAt) {
          const Hx = this.targets.lookHeading(Jx),
            Ox = this.targets.pitch(Jx),
            rx = 1 - Math.exp(-xx / 50),
            hx = (0, Kx.z)(this.eyeHeading + (0, Kx.B)(this.eyeHeading, Hx) * rx),
            cx = this.eyePitch + (Ox - this.eyePitch) * rx,
            tx = Jx !== this.Ki.localPlayerId && Number.isFinite(hx) && Number.isFinite(cx) && !ox;
          this.eyeHeading = tx ? hx : (0, Kx.z)(Hx), this.eyePitch = tx ? cx : Ox, this.base.heading = this.eyeHeading, this.base.pitch = this.eyePitch
        } else {
          var fx;
          this.eyeHeading = NaN, this.eyePitch = NaN, Ex(Ax, cx.lookDirection, null !== (fx = cx.lookAt) && void 0 !== fx ? fx : Jx, this.targets, this.base)
        }
        Hx.apply(this.base, Ox), Ox.fov = Xx(cx, this.Ki)
      }
      continueFrom(xx) {
        xx instanceof Ux && (0, rx.t)(xx.settings.target, this.settings.target) && ((0, Kx.k)(xx.base, this.base), (0, tx.i)(xx.goal, this.goal), (0, tx.i)(xx.lastFeet, this.lastFeet), this.foundFeet = xx.foundFeet, (0, tx.i)(xx.smoothed, this.smoothed), (0, tx.i)(xx.sN, this.sN), this.started = xx.started, this.eyeHeading = xx.eyeHeading, this.eyePitch = xx.eyePitch, !0 === xx.settings.avoidTerrain && this.pull.xR(xx.pull))
      }
      reset(xx) {
        px(this.base, xx), this.sN.fill(0), this.started = !1, this.pull.reset(), this.eyeHeading = NaN, this.eyePitch = NaN
      }
      pullIn(xx, Hx, Ox) {
        const rx = this.targets.aimPoint(xx),
          Kx = Ox.position,
          hx = rx ? Px(rx, Kx) : NaN;
        if (!rx || !(hx > 0)) return this.pull.reset(), 1;
        const cx = this.toCamera;
        for (let tx = 0; tx < 3; tx++) cx[tx] = (Kx[tx] - rx[tx]) / hx;
        const Jx = this.pull.update(function(xx, Hx, Ox, rx) {
          const Kx = xx.raycastTerrain(Hx, Ox, rx);
          return null !== Kx && Number.isFinite(Kx) ? Math.min(rx, Math.max(0, Kx - .2)) : rx
        }(this.Ki, rx, cx, hx), hx, cx, Hx);
        if (Jx >= hx) return 1;
        for (let tx = 0; tx < 3; tx++) Kx[tx] = rx[tx] + cx[tx] * Jx;
        return Jx / hx
      }
      placeGoal(xx, Hx) {
        const Ox = this.settings.offset;
        let rx = Ox[0],
          Kx = Ox[2];
        if ("target" === this.settings.offsetSpace) {
          const xx = this.targets.heading(Hx),
            hx = Math.cos(xx),
            cx = Math.sin(xx);
          rx = Ox[0] * hx + Ox[2] * cx, Kx = -Ox[0] * cx + Ox[2] * hx
        }
        this.goal[0] = xx[0] + rx, this.goal[1] = xx[1] + Ox[1], this.goal[2] = xx[2] + Kx
      }
    }
    class qx {
      constructor(xx, Hx, Ox, rx) {
        var Kx, hx;
        this.settings = xx, this.Ki = Hx, this.sampler = void 0, this.base = void 0, this.resolveTarget = void 0, this.elapsedMs = 0, this.sampler = xx.keyframes.length > 0 ? new Mx(xx.keyframes, null === (Kx = xx.smooth) || void 0 === Kx || Kx, null !== (hx = xx.loop) && void 0 !== hx && hx) : null, this.base = (0, tx.g)(rx, (0, tx.l)()), this.resolveTarget = xx => Ox.aimPoint(xx)
      }
      update(xx, Hx, Ox) {
        this.elapsedMs += xx;
        const rx = Xx(this.settings, this.Ki);
        this.sampler ? this.sampler.sample(this.elapsedMs, this.resolveTarget, rx, this.base) : this.base.fov = rx, (0, tx.i)(this.base.position, Ox.position), Ox.fov = this.base.fov, Hx.apply(this.base, Ox)
      }
      continueFrom(xx) {
        xx instanceof qx && (0, rx.t)(xx.settings.keyframes, this.settings.keyframes) && (this.elapsedMs = xx.elapsedMs, (0, tx.g)(xx.base, this.base))
      }
      reset(xx) {
        px(this.base, xx), Number.isFinite(this.elapsedMs) || (this.elapsedMs = 0)
      }
    }

    function Lx(xx, Hx) {
      return (0, rx.w)(xx, Hx)
    }
    class Vx {
      constructor(xx, Hx, Ox) {
        var rx;
        this.settings = xx, this.Ki = Hx, this.pose = void 0, this.lastGoodPose = void 0, this.look = void 0, this.targets = void 0, this.mode = void 0, this.warnedNonFinite = !1;
        const Kx = null !== Ox && Ox.settings.mode === xx.mode,
          hx = Kx ? Ox.pose : Hx.getDefaultPose();
        this.pose = (0, tx.g)(hx, (0, tx.l)()), this.lastGoodPose = (0, tx.g)(Kx ? Ox.lastGoodPose : hx, (0, tx.l)()), this.look = new Nx(xx.playerLook), this.targets = null !== (rx = null === Ox || void 0 === Ox ? void 0 : Ox.targets) && void 0 !== rx ? rx : new mx(Hx);
        const cx = (0, tx.g)(hx, (0, tx.l)());
        Kx && Ox.look.unapply(cx, cx), this.mode = function(xx, Hx, Ox, rx) {
          switch (xx.mode) {
            case "fixed":
              return new Rx(xx, Hx, Ox, rx);
            case "follow":
              return new Ux(xx, Hx, Ox, rx);
            case "path":
              return new qx(xx, Hx, Ox, rx);
            case "frame":
              return new jx(xx, Hx, Ox, rx)
          }
        }(xx, Hx, this.targets, cx), Kx && (this.look.continueFrom(Ox.look), this.mode.continueFrom(Ox.mode))
      }
      update(xx, Hx) {
        return this.look.update(xx, Hx), this.mode.update(xx, this.look, this.pose), (0, tx.n)(this.pose) ? (0, tx.g)(this.pose, this.lastGoodPose) : (this.warnedNonFinite || (console.warn("Scripted camera produced a non-finite pose; holding the last good one"), this.warnedNonFinite = !0), (0, tx.g)(this.lastGoodPose, this.pose), this.mode.reset((0, tx.n)(this.lastGoodPose) ? this.lastGoodPose : this.Ki.getDefaultPose())), this.pose
      }
    }

    function wx(xx) {
      return [0, 0, xx[2], xx[3]]
    }
    class Bx {
      constructor(xx) {
        this.Ki = xx, this.settings = {
          mode: "default"
        }, this.pending = null, this.fade = new Jx, this.shot = null, this.blend = null, this.mixed = (0, tx.l)(), this.output = (0, tx.l)(), this.hasOutput = !1, this.loadingPositions = [], this.loadingSlots = Array.from({
          length: 3
        }, (() => [0, 0, 0]))
      }
      setSettings(xx) {
        const Hx = (0, Sx.c)(xx);
        if ((0, rx.t)(Hx, this.pending ? this.pending.settings : this.settings)) return;
        const Ox = Lx(this.settings, Hx);
        if (void 0 !== Hx.transition && !Ox) return this.pending = {
          settings: Hx,
          shot: "default" === Hx.mode ? null : new Vx(Hx, this.Ki, null)
        }, void this.fade.fadeOut(Hx.transition);
        const Kx = null !== this.pending;
        this.pending = null, !Kx && Ox || this.fade.fadeIn(rx.j.minTransitionFadeMs), this.show(Hx, !1)
      }
      show(xx, Hx) {
        var Ox, Kx;
        if ((0, rx.t)(xx, this.settings)) return;
        const cx = !Hx && Lx(this.settings, xx);
        this.settings = xx;
        const Jx = null !== this.blend && this.blend.elapsedMs > 0,
          Sx = (0, tx.g)(this.hasOutput ? this.output : this.Ki.getDefaultPose(), (0, tx.l)());
        if (this.shot = "default" === xx.mode ? null : new Vx(xx, this.Ki, Hx ? null : this.shot), cx) return;
        const Dx = Hx || !this.shot && !this.hasOutput ? 0 : null !== (Ox = xx.blendInMs) && void 0 !== Ox ? Ox : 0;
        if (Dx <= 0) return void(this.blend = null);
        const ox = (0, hx.q)(null !== (Kx = xx.blendEasing) && void 0 !== Kx ? Kx : "easeInOut");
        this.blend = {
          from: Sx,
          fromScripted: this.hasOutput,
          headingDelta: NaN,
          elapsedMs: 0,
          durationMs: Dx,
          easing: Jx ? wx(ox) : ox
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
      update(xx, Hx) {
        const Ox = Number.isFinite(xx) && xx > 0 ? xx : 0;
        if (this.fade.advance(Ox) && null !== this.pending) {
          const {
            settings: xx
          } = this.pending;
          this.pending = null, this.show(xx, !0)
        }
        this.loadingPositions.length = 0;
        const rx = this.pending;
        if (null !== rx && void 0 !== rx && rx.shot) {
          const xx = "path" === rx.settings.mode ? 0 : Ox;
          this.noteLoadingPosition(rx.shot.update(xx, tx.c).position)
        }
        if (!this.isActive()) return this.hasOutput = !1, null;
        const cx = this.shot ? this.shot.update(Ox, Hx) : this.Ki.getDefaultPose();
        this.shot && this.noteLoadingPosition(cx.position);
        const Jx = this.blend;
        if (!Jx) return this.writeOutput(cx);
        Jx.elapsedMs += Ox;
        const Sx = Math.min(1, Jx.elapsedMs / Jx.durationMs);
        if (Jx.headingDelta = Number.isFinite(Jx.headingDelta) ? (0, Kx.F)(Jx.headingDelta, cx.heading - Jx.from.heading) : (0, Kx.B)(Jx.from.heading, cx.heading), (0, tx.s)(Jx.from, cx, Jx.headingDelta, (0, hx.m)(Sx, Jx.easing), this.mixed), Sx >= 1) {
          if (this.blend = null, !this.shot) return this.hasOutput = !1, null
        } else Jx.fromScripted && this.noteLoadingPosition(Jx.from.position);
        return this.writeOutput(this.mixed)
      }
      noteLoadingPosition(xx) {
        if (xx.every(Number.isFinite)) {
          const Hx = this.loadingPositions;
          Hx.push((0, tx.i)(xx, this.loadingSlots[Hx.length]))
        }
      }
      writeOutput(xx) {
        const Hx = this.output;
        (0, tx.n)(xx) ? (0, tx.g)(xx, Hx) : this.hasOutput || (0, tx.g)(this.Ki.getDefaultPose(), Hx), Hx.pitch = (0, Kx.i)(Hx.pitch);
        const Ox = this.Ki.getDefaultFov(),
          hx = Number.isFinite(Ox) && Ox > 0 && Ox < 180,
          cx = hx ? Math.min(rx.j.minFov, Ox) : rx.j.minFov,
          Jx = hx ? Math.max(rx.j.maxFov, Ox) : rx.j.maxFov;
        return Hx.fov = Number.isFinite(Hx.fov) ? Math.min(Jx, Math.max(cx, Hx.fov)) : Jx, this.hasOutput = !0, Hx
      }
    }
  },
  41570: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Kx,
      g: () => Jx,
      i: () => cx,
      l: () => hx,
      n: () => Sx,
      r: () => tx,
      s: () => Dx
    });
    var rx = Ox(39091);
    const Kx = {
      vU: 0,
      hq: 0
    };

    function hx() {
      return {
        position: [0, 0, 0],
        heading: 0,
        pitch: 0,
        fov: 0
      }
    }

    function cx(xx, Hx) {
      return Hx[0] = xx[0], Hx[1] = xx[1], Hx[2] = xx[2], Hx
    }

    function Jx(xx, Hx) {
      return cx(xx.position, Hx.position), Hx.heading = xx.heading, Hx.pitch = xx.pitch, Hx.fov = xx.fov, Hx
    }

    function tx(xx, Hx) {
      return Array.isArray(xx) && xx.length === Hx && xx.every(Number.isFinite)
    }

    function Sx(xx) {
      return tx(xx.position, 3) && Number.isFinite(xx.heading) && Number.isFinite(xx.pitch) && Number.isFinite(xx.fov)
    }

    function Dx(xx, Hx, Ox, Kx, hx) {
      for (let rx = 0; rx < 3; rx++) hx.position[rx] = xx.position[rx] + (Hx.position[rx] - xx.position[rx]) * Kx;
      return hx.heading = (0, rx.z)(xx.heading + Ox * Kx), hx.pitch = xx.pitch + (Hx.pitch - xx.pitch) * Kx, hx.fov = xx.fov + (Hx.fov - xx.fov) * Kx, hx
    }
  },
  41588: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Yx,
      d: () => Xx
    });
    var rx = Ox(41579),
      Kx = Ox(41570);
    const hx = rx.g,
      cx = rx.l,
      Jx = rx.i;

    function tx(xx, Hx, Ox, rx) {
      return Number.isFinite(xx) ? Math.min(Ox, Math.max(Hx, xx)) : rx
    }

    function Sx(xx, Hx, Ox) {
      return void 0 !== xx && Number.isFinite(xx) ? Math.min(Ox, Math.max(Hx, xx)) : void 0
    }

    function Dx(xx) {
      const Hx = rx.j.maxCoordinate;
      return [Math.min(Hx, Math.max(-Hx, xx[0])), Math.min(Hx, Math.max(-Hx, xx[1])), Math.min(Hx, Math.max(-Hx, xx[2]))]
    }

    function ox(xx) {
      return "string" === typeof xx ? xx : (0, Kx.r)(xx, 3) ? Dx(xx) : void 0
    }
    const ix = new RegExp(rx.p);

    function Xx(xx) {
      return "string" === typeof xx && ix.test(xx)
    }

    function Ix(xx) {
      const Hx = [];
      if (!Array.isArray(xx)) return Hx;
      for (const Ox of xx.slice(0, rx.j.maxFrameTargets)) {
        const xx = ox(Ox);
        void 0 === xx || "string" === typeof xx && !Xx(xx) || Hx.push(xx)
      }
      return Hx
    }

    function jx(xx) {
      if (!(0, Kx.r)(xx, 3)) return;
      const Hx = Math.max(Math.abs(xx[0]), Math.abs(xx[1]), Math.abs(xx[2])),
        Ox = Math.hypot(xx[0] / Hx, xx[1] / Hx, xx[2] / Hx);
      return 0 === Hx || Hx * Ox < rx.j.minDirectionLength ? void 0 : [xx[0] / Hx / Ox, xx[1] / Hx / Ox, xx[2] / Hx / Ox]
    }

    function Nx(xx) {
      if (void 0 !== xx) return "string" === typeof xx ? hx.includes(xx) ? xx : void 0 : (0, Kx.r)(xx, 4) ? [tx(xx[0], 0, 1, 0), tx(xx[1], rx.j.minEasingY, rx.j.maxEasingY, 0), tx(xx[2], 0, 1, 1), tx(xx[3], rx.j.minEasingY, rx.j.maxEasingY, 1)] : "linear"
    }

    function Ax(xx) {
      if (xx) return {
        maxYaw: tx(xx.maxYaw, 0, rx.j.maxPlayerLook, 0),
        maxPitch: tx(xx.maxPitch, 0, rx.j.maxPlayerLook, 0),
        returnMs: Sx(xx.returnMs, 0, rx.j.maxReturnMs)
      }
    }
    const fx = new RegExp(rx.d);

    function Tx(xx) {
      var Hx;
      if ("object" !== typeof xx || null === xx) return;
      const Ox = rx.j.maxTransitionMs,
        Kx = rx.j.minTransitionFadeMs;
      return {
        colour: "string" === typeof xx.colour && fx.test(xx.colour) ? xx.colour : rx.e,
        outMs: tx(xx.outMs, Kx, Ox, Kx),
        holdMs: tx(null !== (Hx = xx.holdMs) && void 0 !== Hx ? Hx : 0, 0, Ox, 0),
        inMs: tx(xx.inMs, Kx, Ox, Kx)
      }
    }

    function ax(xx) {
      return !0 === xx || void 0
    }

    function Px(xx) {
      if ("object" !== typeof xx || null === xx) return !1;
      const Hx = xx.lookAt;
      return Number.isFinite(xx.timeMs) && (0, Kx.r)(xx.position, 3) && (void 0 === Hx || "string" === typeof Hx || (0, Kx.r)(Hx, 3))
    }

    function zx(xx) {
      return {
        ...xx,
        timeMs: tx(xx.timeMs, 0, rx.j.maxPathMs, 0),
        position: Dx(xx.position),
        lookAt: ox(xx.lookAt),
        lookDirection: jx(xx.lookDirection),
        fov: Sx(xx.fov, rx.j.minFov, rx.j.maxFov),
        easing: Nx(xx.easing)
      }
    }

    function Wx(xx) {
      const Hx = [];
      if (!Array.isArray(xx)) return Hx;
      for (const Ox of xx.slice(0, rx.j.maxKeyframes)) {
        if (!Px(Ox)) continue;
        const xx = zx(Ox);
        (0 === Hx.length || xx.timeMs > Hx[Hx.length - 1].timeMs) && Hx.push(xx)
      }
      return Hx
    }

    function Yx(xx) {
      if ("object" !== typeof xx || null === xx) return {
        mode: "default"
      };
      const Hx = {
          blendInMs: Sx(xx.blendInMs, 0, rx.j.maxBlendInMs),
          blendEasing: Nx(xx.blendEasing),
          transition: Tx(xx.transition),
          letterbox: ax(xx.letterbox),
          hideHud: ax(xx.hideHud)
        },
        Ox = {
          mode: "default",
          ...Hx
        };
      if ("default" === xx.mode || "fixed" === xx.mode && !(0, Kx.r)(xx.position, 3)) return Ox;
      const hx = {
        ...Hx,
        fov: Sx(xx.fov, rx.j.minFov, rx.j.maxFov),
        playerFacing: (ix = xx.playerFacing, cx.includes(ix) ? ix : void 0),
        playerLook: Ax(xx.playerLook)
      };
      var ix, Xx, fx;
      switch (xx.mode) {
        case "fixed":
          return {
            ...xx, ...hx, position: Dx(xx.position), lookAt: ox(xx.lookAt), lookDirection: jx(xx.lookDirection)
          };
        case "follow":
          return {
            ...xx, ...hx, target: "string" === typeof xx.target ? xx.target : void 0, anchor: (fx = xx.anchor, Jx.includes(fx) ? fx : void 0), lookAt: ox(xx.lookAt), offset: (Xx = xx.offset, Array.isArray(Xx) ? [tx(Xx[0], -rx.j.maxOffset, rx.j.maxOffset, 0), tx(Xx[1], -rx.j.maxOffset, rx.j.maxOffset, 0), tx(Xx[2], -rx.j.maxOffset, rx.j.maxOffset, 0)] : [0, 0, 0]), lookDirection: jx(xx.lookDirection), smoothMs: Sx(xx.smoothMs, 0, rx.j.maxSmoothMs)
          };
        case "path":
          return {
            ...xx, ...hx, keyframes: Wx(xx.keyframes)
          };
        case "frame":
          return {
            ...xx, ...hx, targets: Ix(xx.targets), viewHeading: Sx(xx.viewHeading, -rx.j.maxFrameHeading, rx.j.maxFrameHeading), viewElevation: Sx(xx.viewElevation, 0, rx.j.maxFrameElevation), padding: Sx(xx.padding, 0, rx.j.maxFrameDistance), closestDistance: Sx(xx.closestDistance, 0, rx.j.maxFrameDistance), furthestDistance: Sx(xx.furthestDistance, 0, rx.j.maxFrameDistance), smoothMs: Sx(xx.smoothMs, 0, rx.j.maxSmoothMs)
          };
        default:
          return Ox
      }
    }
  },
  41616: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => rx
    });
    const rx = {
      message: [{
        translationKey: "general:bunnyHoppingDisabled"
      }],
      timeoutLength: 2e3,
      type: "Error"
    }
  },
  41508: (xx, Hx, Ox) => {
    function rx(xx, Hx) {
      return Hx.set(xx), Hx
    }
    Ox.d(Hx, {
      e: () => rx
    })
  },
  41500: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => cx
    });
    var rx = Ox(3688),
      Kx = Ox.n(rx);
    const hx = [1, 1, 1];

    function cx(xx) {
      if (!xx) return [...hx];
      try {
        const [Hx, Ox, rx] = Kx()(xx).rgb().array();
        return [Hx / 255, Ox / 255, rx / 255]
      } catch (Hx) {
        return console.warn(`Invalid groundArrowPath colour "${xx}":`, Hx), [...hx]
      }
    }
  },
  41614: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Jx,
      e: () => Sx,
      g: () => tx
    });
    var rx = Ox(336),
      Kx = Ox(4249);
    const hx = /\/textures\/skyBoxes\/(space_blue|space_lightblue|space_red_2|space_white)\/(_[np][xyz]\.jpg)$/,
      cx = 512;

    function Jx(xx) {
      var Hx;
      const Ox = Math.min(screen.width, screen.height) * (null !== (Hx = (0, rx.d)()) && void 0 !== Hx ? Hx : (0, Kx.s)());
      return Math.max(window.innerHeight * (0, Kx.s)(), Ox) / (0, Kx.w)(xx)
    }

    function tx(xx, Hx, Ox) {
      return Hx / (2 * Math.tan(Ox / 2)) > cx ? xx : Sx(xx)
    }

    function Sx(xx) {
      return xx.map((xx => xx.replace(hx, "/textures/skyBoxes/$1/1024/$2")))
    }
  },
  41346: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => cx,
      g: () => Jx,
      k: () => tx
    });
    const rx = "waterEnter",
      Kx = "waterDive",
      hx = "waterSwim",
      cx = "waterUnder",
      Jx = [rx, Kx, hx, cx];
    class tx {
      constructor(xx) {
        this.host = xx, this.primed = !1, this.bodyIn = !1, this.eyeIn = !1, this.outSinceMs = -1 / 0, this.lastSplashMs = -1 / 0, this.swum = 0, this.eyeOutSinceMs = -1 / 0, this.eyeInSinceMs = 1 / 0, this.looping = !1, this.loopQuietSinceMs = 1 / 0, this.prevHspeed = 0
      }
      xi(xx) {
        const Hx = xx.eligible && xx.bodyInWater,
          Ox = xx.eligible && xx.eyeInWater;
        this.primed || (this.primed = !0, this.bodyIn = Hx, this.outSinceMs = Hx ? 1 / 0 : -1 / 0), Hx !== this.bodyIn && (this.bodyIn = Hx, Hx ? this.enter(xx) : this.outSinceMs = xx.nowMs), Hx && !xx.onGround && xx.hspeed >= 1 && xx.Wt > 0 && (this.swum += xx.Wt, this.swum >= 3 && (this.swum = 0, this.host.play(hx, .1, .9 + .2 * this.host.random()))), this.eye(Ox, Hx, xx.nowMs), this.prevHspeed = Number.isFinite(xx.hspeed) ? xx.hspeed : 0
      }
      reset() {
        this.looping && (this.host.stopLoop(), this.looping = !1), this.eyeIn = !1, this.host.muffle(!1), this.primed = !1, this.bodyIn = !1, this.swum = 0, this.loopQuietSinceMs = 1 / 0, this.eyeOutSinceMs = -1 / 0, this.eyeInSinceMs = 1 / 0, this.prevHspeed = 0
      }
      enter(xx) {
        const Hx = xx.nowMs - this.outSinceMs;
        if (this.outSinceMs = 1 / 0, Hx >= 1e3 && (this.swum = 0), xx.jumped || Hx < 1e3 || xx.nowMs - this.lastSplashMs < 1e3) return;
        const Ox = Math.min(.5 * Math.max(xx.hspeed, this.prevHspeed), 14),
          hx = Math.max(-Math.min(xx.sA, xx.prevVy), Ox);
        if (!(hx >= 2)) return;
        this.lastSplashMs = xx.nowMs;
        const cx = this.host.random();
        hx >= 15 ? this.host.play(Kx, .35 + .25 * Math.min(1, (hx - 15) / 9), .92 + .08 * cx) : this.host.play(rx, .1 + (hx - 2) / 13 * .3, .95 + .15 * cx)
      }
      eye(xx, Hx, Ox) {
        if (xx) {
          if (this.eyeOutSinceMs = -1 / 0, !this.eyeIn) {
            if (this.eyeInSinceMs === 1 / 0 && (this.eyeInSinceMs = Ox), !(Ox - this.eyeInSinceMs >= 200)) return;
            this.eyeIn = !0, this.host.muffle(!0), this.looping || (this.host.startLoop(cx), this.looping = !0), this.host.fadeLoop(.35, 300), this.loopQuietSinceMs = 1 / 0
          }
        } else {
          if (this.eyeInSinceMs = 1 / 0, this.eyeIn) return this.eyeOutSinceMs === -1 / 0 && (this.eyeOutSinceMs = Ox), void(Ox - this.eyeOutSinceMs >= (Hx ? 1e3 : 150) && (this.eyeIn = !1, this.host.muffle(!1), this.host.fadeLoop(0, 250), this.loopQuietSinceMs = Ox));
          this.looping && Ox - this.loopQuietSinceMs >= 3e3 && (this.host.stopLoop(), this.looping = !1, this.loopQuietSinceMs = 1 / 0)
        }
      }
    }
  },
  41493: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Kx
    });
    var rx = Ox(212);

    function Kx(xx, Hx, Ox, Kx, hx, cx, Jx, tx, Sx, Dx, ox) {
      const ix = rx.i.Ro,
        Xx = hx - Ox;
      let Ix = Xx * (cx - Kx);
      Dx.fill(0, 0, Ix);
      for (let rx = Math.floor((tx - 1) / ix);
        (rx + 1) * ix > Jx; rx--) {
        const jx = rx * ix;
        for (let Nx = Math.floor(Ox / ix); Nx * ix < hx; Nx++) {
          const Ax = Nx * ix,
            fx = Math.max(Ox - Ax, 0),
            Tx = Math.min(hx - Ax, ix);
          for (let hx = Math.floor(Kx / ix); hx * ix < cx; hx++) {
            const ax = xx(Nx, rx, hx);
            if (!ax) continue;
            const Px = hx * ix,
              zx = Math.max(Kx - Px, 0),
              Wx = Math.min(cx - Px, ix),
              Yx = ax.II,
              Fx = ax.aX,
              ux = Fx.data;
            for (let xx = Math.min(tx - 1 - jx, ix - 1); xx >= Math.max(Jx - jx, 0); xx--) {
              const rx = Yx[xx],
                hx = rx === Hx;
              if (hx || 0 !== Sx[rx]) {
                for (let Hx = fx; Hx < Tx; Hx++)
                  for (let cx = zx; cx < Wx; cx++) {
                    const Jx = (Px + cx - Kx) * Xx + Ax + Hx - Ox;
                    if (0 !== Dx[Jx]) continue;
                    const tx = hx ? ux[Fx.index(Hx, xx, cx)] : rx;
                    0 !== Sx[tx] && (Dx[Jx] = tx, ox[Jx] = jx + xx, Ix--)
                  }
                if (0 === Ix) return
              }
            }
          }
        }
      }
    }
  },
  35764: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => hx,
      f: () => Jx,
      i: () => cx,
      l: () => Kx,
      m: () => rx
    });
    const rx = {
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
      Kx = "/textures/dayNight/sun.png",
      hx = "/textures/dayNight/moon.png",
      cx = "/textures/dayNight/stars",
      Jx = ["_px.png", "_py.png", "_pz.png", "_nx.png", "_ny.png", "_nz.png"]
  },
  41579: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => ox,
      e: () => ix,
      g: () => rx,
      i: () => Kx,
      j: () => Sx,
      l: () => hx,
      p: () => Dx,
      t: () => tx,
      w: () => Jx
    });
    const rx = ["linear", "easeIn", "easeOut", "easeInOut"],
      Kx = ["feet", "eye"],
      hx = ["movement", "camera", "cursor"],
      cx = ["targets", "playerFacing", "blendInMs", "blendEasing", "transition", "letterbox", "hideHud"];

    function Jx(xx, Hx) {
      return tx(xx, Hx, cx)
    }

    function tx(xx, Hx) {
      let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      if (xx === Hx || Number.isNaN(xx) && Number.isNaN(Hx)) return !0;
      if ("object" !== typeof xx || "object" !== typeof Hx || null === xx || null === Hx || Array.isArray(xx) !== Array.isArray(Hx)) return !1;
      const rx = xx,
        Kx = Hx;
      for (const hx of new Set([...Object.keys(rx), ...Object.keys(Kx)]))
        if (!Ox.includes(hx) && !tx(rx[hx], Kx[hx])) return !1;
      return !0
    }
    const Sx = {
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
      Dx = "^-[1-9][0-9]*$",
      ox = "^#[0-9a-fA-F]{6}$",
      ix = "#000000"
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);