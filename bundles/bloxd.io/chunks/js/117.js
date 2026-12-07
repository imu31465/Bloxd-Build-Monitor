export const id = 117;
export const ids = [117];
export const modules = {
  42847: (xx, px, gx) => {
    gx.d(px, {
      c: () => bx,
      f: () => Px
    });
    var Zx = gx(42135);
    const Px = {
        now: () => performance.now(),
        after: (xx, px) => {
          const gx = setTimeout(px, xx);
          return () => {
            clearTimeout(gx)
          }
        }
      },
      Ux = Zx.d / Zx.j * 1e3 + 200;
    class bx {
      constructor(xx, px, gx) {
        this.send = xx, this.isSuspended = px, this.clock = gx, this.sentAt = [], this.vk = [], this.cancelFlush = null
      }
      push(xx, px) {
        const gx = (0, Zx.k)(xx, px);
        null !== gx && (0 !== this.vk.length || this.isSuspended() || !this.canSend() ? this.vk.length >= 100 ? console.warn(`Dropping game message ${JSON.stringify(xx)}: 100 are already waiting to be sent`) : (this.vk.push({
          message: gx,
          heldAt: this.clock.now()
        }), this.scheduleFlush()) : this.sendNow(gx))
      }
      clear() {
        this.vk.length = 0, null !== this.cancelFlush && (this.cancelFlush(), this.cancelFlush = null)
      }
      canSend() {
        return this.sentAt.length < Zx.d || this.clock.now() - this.sentAt[0] >= Ux
      }
      sendNow(xx) {
        this.sentAt.push(this.clock.now()), this.sentAt.length > Zx.d && this.sentAt.shift(), this.send(xx)
      }
      dropIfExpired() {
        if (0 === this.vk.length || this.clock.now() - this.vk[0].heldAt <= Zx.f) return;
        const xx = this.vk.map((xx => {
          let {
            message: px
          } = xx;
          return px.mk
        }));
        this.vk.length = 0, console.warn(`Dropping ${xx.length} game messages, the oldest held over ${Zx.f} ms: ${JSON.stringify(xx)}`)
      }
      scheduleFlush() {
        if (null !== this.cancelFlush) return;
        const xx = this.isSuspended() ? 250 : this.sentAt[0] + Ux - this.clock.now();
        this.cancelFlush = this.clock.after(xx, (() => {
          for (this.cancelFlush = null, this.dropIfExpired(); this.vk.length > 0 && !this.isSuspended() && this.canSend();) {
            const xx = this.vk[0];
            this.vk.shift(), this.sendNow(xx.message)
          }
          this.vk.length > 0 && this.scheduleFlush()
        }))
      }
    }
  },
  42376: (xx, px, gx) => {
    gx.d(px, {
      d: () => Ux,
      h: () => Px
    });
    const Zx = new Map;

    function Px(xx, px) {
      Zx.set(xx, px)
    }

    function Ux(xx) {
      return xx ? Zx.get(xx) : void 0
    }
  },
  43560: (xx, px, gx) => {
    gx.d(px, {
      d: () => Px
    });
    var Zx = gx(41850);

    function Px(xx, px, gx) {
      var Px, Ux, bx, Fx, fx, zx, kx;
      const sx = (0, Zx.b)(xx, px, gx[0], gx[1], gx[2]),
        ax = sx ? null !== (Px = sx.textCell) && void 0 !== Px ? Px : sx.rect.anchor : gx,
        wx = px(ax[0], ax[1], ax[2]);
      return {
        pos: [gx[0], gx[1], gx[2]],
        noticeboardSpan: sx && {
          width: sx.rect.width,
          height: sx.rect.height
        },
        text: null !== (Ux = null === wx || void 0 === wx || null === (bx = wx.persisted) || void 0 === bx || null === (Fx = bx.shared) || void 0 === Fx ? void 0 : Fx.text) && void 0 !== Ux ? Ux : "",
        textSize: null !== (fx = null === wx || void 0 === wx || null === (zx = wx.persisted) || void 0 === zx || null === (kx = zx.shared) || void 0 === kx ? void 0 : kx.textSize) && void 0 !== fx ? fx : null
      }
    }
  },
  42167: (xx, px, gx) => {
    function Zx(xx) {
      switch (xx.kind) {
        case void 0:
        case "flatEmissive":
          return !1;
        case "chevronPath":
        case "furnaceFire":
          return !0
      }
    }
    gx.d(px, {
      b: () => Px,
      c: () => Ux,
      g: () => Zx
    });
    const Px = 4,
      Ux = 3
  },
  42895: (xx, px, gx) => {
    gx.d(px, {
      c: () => Px,
      e: () => Ux
    });
    var Zx = gx(488);
    const Px = new Set(["bedwars", "bridgeBattle", "buildAFactory2", "carDash", "classic", "clutch", "containmentBreach", "cooking", "defusal", "frontline", "goalRush", "greenville", "hideseek", "luckyBedwars", "murderMystery", "ninetyNineNights", "oneBlock", "plots", "pvpCiv", "secretSanta", "shooting", "skyIslands", "skyblock", "snowballForts", "tsunami"]);
    class Ux {
      constructor(xx) {
        this.importGame = xx, this.loads = new Map, this.loaded = new Map
      }
      load(xx) {
        const px = (0, Zx.ac)(xx);
        if (!Px.has(px)) return Promise.resolve(void 0);
        let gx = this.loads.get(px);
        return gx || (gx = this.importGame(px).then((xx => {
          const gx = xx.default;
          if ("function" !== typeof gx) throw new Error(`${px}'s client code has no default-exported factory`);
          return this.loaded.set(px, gx), gx
        })).catch((xx => {
          throw this.loads.delete(px), xx
        })), this.loads.set(px, gx)), gx
      }
      loadedFactory(xx) {
        const px = (0, Zx.ac)(xx);
        if (!Px.has(px)) return;
        const gx = this.loaded.get(px);
        if (!gx) throw new Error(`${px}'s client code started before it loaded`);
        return gx
      }
    }
  },
  42893: (xx, px, gx) => {
    function Zx(xx, px) {
      return Object.values({
        ...xx,
        ...px
      }).filter((xx => null !== xx))
    }
    gx.d(px, {
      e: () => Zx
    })
  },
  43563: (xx, px, gx) => {
    gx.d(px, {
      b: () => bx
    });
    var Zx = gx(11772),
      Px = gx(36951),
      Ux = gx(5328);

    function bx(xx) {
      if (xx === Zx.e) return 0;
      const px = (0, Ux.d)(xx);
      if (void 0 !== px && px <= Px.MAX_BLOCK_ID) return px;
      const gx = (0, Ux.d)(xx.split("|")[0]);
      if (void 0 !== gx && gx <= Px.MAX_BLOCK_ID && (0, Px.rootMetaDescOf)(gx) === xx) return gx;
      throw new Error(`Invalid block name. You sent ${xx}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`)
    }
  },
  42949: (xx, px, gx) => {
    gx.d(px, {
      d: () => Px
    });
    var Zx = gx(24);
    class Px {
      constructor(xx) {
        this.screen = xx, this.hidesHud = !1
      }
      show(xx, px) {
        this.screen.setFade(xx.colour, xx.alpha), this.screen.setLetterbox(!0 === px.letterbox, xx.alpha < 1), this.setHudHidden(!0 === px.hideHud)
      }
      clear() {
        this.screen.clear(), this.setHudHidden(!1)
      }
      setHudHidden(xx) {
        this.hidesHud !== xx && (this.hidesHud = xx, Zx.e.set({
          isUiHiddenByCamera: xx
        }))
      }
    }
  },
  42941: (xx, px, gx) => {
    gx.d(px, {
      d: () => Ux,
      g: () => Px
    });
    var Zx = gx(40247);

    function Px(xx) {
      var px;
      const gx = "default" === xx.mode ? "movement" : null !== (px = xx.playerFacing) && void 0 !== px ? px : "movement";
      return "cursor" === gx ? {
        facing: gx,
        mouseTurns: null
      } : {
        facing: gx,
        mouseTurns: "default" !== xx.mode && void 0 !== xx.playerLook ? "look" : "view"
      }
    }

    function Ux(xx, px, gx, Px, Ux, bx) {
      return bx.dW = 0, bx.DW = 0, bx.pointedAt = void 0, void 0 !== Px ? Ux ? (bx.pointedAt = Px, xx) : (0, Zx.C)(Px.heading) : Ux ? (bx.dW = px, bx.DW = gx, xx) : (0, Zx.C)(xx + px)
    }
  },
  42919: (xx, px, gx) => {
    gx.d(px, {
      c: () => rx
    });
    var Zx = gx(42926),
      Px = gx(40247),
      Ux = gx(40551);

    function bx(xx, px, gx, Zx) {
      if (!(Zx > 0)) return px;
      const Px = px > xx ? Math.min(px, xx + gx / Zx) : Math.max(px, xx - gx / Zx);
      return Math.abs(px - Px) < 1e-9 ? px : Px
    }
    class Fx {
      constructor() {
        this.phase = null, this.outMs = 0, this.holdMs = 0, this.inMs = 0, this.iW = 0, this.sinceTurnMs = 1 / 0, this.clearMs = 1 / 0, this.waiting = null, this.screen = {
          colour: Zx.h,
          alpha: 0
        }
      }
      getScreen() {
        return this.screen
      }
      fadeOut(xx) {
        !this.isGoingOut() && this.sinceTurnMs < Zx.o.minFadeTurnMs ? this.waiting = {
          turn: "out",
          transition: xx
        } : (this.waiting = null, this.startOut(xx))
      }
      fadeIn(xx) {
        this.isGoingOut() ? this.sinceTurnMs < Zx.o.minFadeTurnMs ? this.waiting = {
          turn: "in",
          minMs: xx
        } : (this.waiting = null, this.startIn(xx)) : this.waiting = null
      }
      advance(xx) {
        const px = this.waiting;
        if (null === px) return this.step(xx);
        const gx = Zx.o.minFadeTurnMs - this.sinceTurnMs;
        if (gx > xx) return this.step(xx);
        const Px = this.step(gx);
        return this.waiting = null, "out" === px.turn ? this.startOut(px.transition) : this.startIn(px.minMs), this.step(xx - gx) || Px
      }
      isGoingOut() {
        return "out" === this.phase || "hold" === this.phase
      }
      startOut(xx) {
        ("in" === this.phase || null === this.phase && this.clearMs < Zx.o.minFadeTurnMs) && (this.sinceTurnMs = 0), this.phase = "out", 0 === this.screen.alpha && (this.screen.colour = xx.colour), this.outMs = xx.outMs, this.holdMs = xx.holdMs, this.inMs = xx.inMs
      }
      startIn(xx) {
        this.isGoingOut() && (this.sinceTurnMs = 0), this.phase = "in", this.inMs = Math.max(xx, this.inMs)
      }
      step(xx) {
        const px = this.screen;
        this.sinceTurnMs += xx, null === this.phase && (this.clearMs += xx);
        let gx = !1,
          Px = xx;
        if ("out" === this.phase) {
          const Zx = (1 - px.alpha) * this.outMs;
          if (px.alpha = bx(px.alpha, 1, xx, this.outMs), px.alpha < 1) return !1;
          this.phase = "hold", this.iW = 0, Px = Math.max(0, xx - Zx), gx = !0
        }
        let Ux = xx;
        if ("hold" === this.phase) {
          this.iW += Px;
          const xx = Math.min(this.iW - this.holdMs, this.sinceTurnMs - Zx.o.minFadeTurnMs);
          if (xx < 0 || gx) return gx;
          this.phase = "in", this.sinceTurnMs = xx, Ux = xx
        }
        return "in" === this.phase && (px.alpha = bx(px.alpha, 0, Ux, this.inMs), px.alpha <= 0 && (this.phase = null, this.clearMs = 0)), gx
      }
    }
    var fx = gx(42905),
      zx = gx(42934),
      kx = gx(40573),
      sx = gx(2355),
      ax = gx(40058);

    function wx(xx, px) {
      for (let gx = 0; gx < px.length; gx++) px[gx] = xx[gx]
    }

    function Nx(xx, px) {
      var gx;
      return null !== (gx = xx.fov) && void 0 !== gx ? gx : px.getDefaultFov()
    }

    function lx(xx, px, gx, Zx, Px) {
      const Ux = 2 / Zx,
        bx = Math.exp(-Ux * Px);
      for (let Fx = 0; Fx < xx.length; Fx++) {
        const Zx = xx[Fx] - gx[Fx],
          fx = (px[Fx] + Ux * Zx) * Px;
        xx[Fx] = gx[Fx] + (Zx + fx) * bx, px[Fx] = (px[Fx] - Ux * fx) * bx
      }
    }
    class Ix {
      constructor(xx, px, gx, Zx) {
        var Ux, bx, Fx, fx, zx;
        this.settings = xx, this.ys = px, this.targets = gx, this.base = void 0, this.closestDistance = void 0, this.furthestDistance = void 0, this.goal = void 0, this.framedTargets = !1, this.smoothed = [0, 0, 0, 0, 0, 0], this.TI = [0, 0, 0, 0, 0, 0], this.started = !1, this.angles = {
          heading: 0,
          pitch: 0
        }, this.points = [], this.forward = [0, 0, 0], this.base = {
          heading: (0, Px.C)((0, sx.k)(null !== (Ux = xx.viewHeading) && void 0 !== Ux ? Ux : 0)),
          pitch: (0, Px.l)((0, sx.k)(null !== (bx = xx.viewElevation) && void 0 !== bx ? bx : 45))
        }, this.closestDistance = null !== (Fx = xx.closestDistance) && void 0 !== Fx ? Fx : Math.min(6, null !== (fx = xx.furthestDistance) && void 0 !== fx ? fx : 1 / 0), this.furthestDistance = null !== (zx = xx.furthestDistance) && void 0 !== zx ? zx : Math.max(64, this.closestDistance);
        const kx = (0, Px.k)(this.base.heading, this.base.pitch, this.forward),
          ax = Zx.position,
          wx = this.closestDistance;
        this.goal = [ax[0] + kx[0] * wx, ax[1] + kx[1] * wx, ax[2] + kx[2] * wx, wx, this.base.heading, this.base.pitch]
      }
      update(xx, px, gx) {
        var Zx, Ux;
        this.placeGoal(null !== (Zx = this.settings.fov) && void 0 !== Zx ? Zx : this.ys.getBaseFov()), this.goal[4] = (0, Px.H)(this.smoothed[4], this.base.heading), this.goal[5] = this.base.pitch;
        const bx = null !== (Ux = this.settings.smoothMs) && void 0 !== Ux ? Ux : 400;
        !this.started || bx < 1 ? (wx(this.goal, this.smoothed), this.TI.fill(0), this.started = !0) : lx(this.smoothed, this.TI, this.goal, bx, xx), this.angles.heading = this.smoothed[4], this.angles.pitch = (0, Px.l)(this.smoothed[5]), px.apply(this.angles, gx);
        const Fx = (0, Px.k)(gx.heading, gx.pitch, this.forward);
        for (let Px = 0; Px < 3; Px++) gx.position[Px] = this.smoothed[Px] - Fx[Px] * this.smoothed[3];
        gx.fov = Nx(this.settings, this.ys)
      }
      continueFrom(xx) {
        xx instanceof Ix && (wx(xx.goal, this.goal), wx(xx.smoothed, this.smoothed), wx(xx.TI, this.TI), this.framedTargets = xx.framedTargets, this.started = xx.started)
      }
      reset() {
        this.TI.fill(0), this.started = !1
      }
      placeGoal(xx) {
        var px;
        let gx = 0;
        for (const kx of this.settings.targets) {
          const xx = this.targets.currentAimPoint(kx);
          xx && (0, fx.g)(xx, this.pointAt(gx++))
        }
        if (gx > 0) this.framedTargets = !0;
        else if (!this.framedTargets) {
          const xx = this.targets.aimPoint(this.ys.localPlayerId);
          xx && (0, fx.g)(xx, this.pointAt(gx++))
        }
        const Zx = this.goal;
        if (0 === gx) return void(Zx[3] = this.withinDistances(Zx[3]));
        for (let fx = 0; fx < 3; fx++) {
          let xx = 1 / 0,
            px = -1 / 0;
          for (let Zx = 0; Zx < gx; Zx++) xx = Math.min(xx, this.points[Zx][fx]), px = Math.max(px, this.points[Zx][fx]);
          Zx[fx] = (xx + px) / 2
        }
        let Px = 0;
        for (let fx = 0; fx < gx; fx++) {
          const xx = this.points[fx];
          Px = Math.max(Px, Math.hypot(xx[0] - Zx[0], xx[1] - Zx[1], xx[2] - Zx[2]))
        }
        const Ux = Math.tan((0, sx.k)(xx) / 2),
          bx = Math.atan(Ux * (!0 === this.settings.letterbox ? ax.g : 1)),
          Fx = Math.atan(Ux * this.ys.getAspectRatio()),
          zx = (Px + (null !== (px = this.settings.padding) && void 0 !== px ? px : 2)) / Math.sin(Math.min(bx, Fx));
        Zx[3] = this.withinDistances(zx)
      }
      withinDistances(xx) {
        return Math.min(this.furthestDistance, Math.max(this.closestDistance, xx))
      }
      pointAt(xx) {
        return xx === this.points.length && this.points.push([0, 0, 0]), this.points[xx]
      }
    }
    class cx {
      constructor(xx) {
        this.limits = xx, this.yawOffset = 0, this.pitchOffset = 0, this.lI = 0, this.pointedAt = null
      }
      continueFrom(xx) {
        this.limits && (this.yawOffset = xx.yawOffset, this.pitchOffset = xx.pitchOffset, this.lI = xx.lI)
      }
      update(xx, px) {
        const gx = this.limits;
        if (!gx) return;
        const Zx = Number.isFinite(px.dW) ? px.dW : 0,
          Px = Number.isFinite(px.DW) ? px.DW : 0;
        if (px.pointedAt) this.lI = 0, this.pointedAt = {
          heading: px.pointedAt.heading,
          pitch: px.pointedAt.pitch
        };
        else if (0 !== Zx || 0 !== Px) this.lI = 0, this.yawOffset += Zx, this.pitchOffset += Px;
        else {
          const px = Math.max(0, this.lI + xx - 200) - Math.max(0, this.lI - 200);
          if (this.lI += xx, void 0 !== gx.returnMs && px > 0) {
            const xx = gx.returnMs > 0 ? Math.exp(-3 * px / gx.returnMs) : 0;
            this.yawOffset *= xx, this.pitchOffset *= xx
          }
        }
        this.clampOffsets(gx)
      }
      clampOffsets(xx) {
        if (xx.maxYaw >= 180) this.yawOffset = (0, Px.G)(0, this.yawOffset);
        else {
          const px = (0, sx.k)(xx.maxYaw);
          this.yawOffset = Math.max(-px, Math.min(px, this.yawOffset))
        }
        const px = (0, sx.k)(xx.maxPitch);
        this.pitchOffset = Math.max(-px, Math.min(px, this.pitchOffset))
      }
      apply(xx, px) {
        this.pointedAt && this.limits && (this.yawOffset = (0, Px.G)(xx.heading, this.pointedAt.heading), this.pitchOffset = this.pointedAt.pitch - xx.pitch, this.pointedAt = null, this.clampOffsets(this.limits));
        const gx = (0, Px.l)(xx.pitch + this.pitchOffset);
        this.pitchOffset = gx - xx.pitch, px.heading = (0, Px.C)(xx.heading + this.yawOffset), px.pitch = gx
      }
      unapply(xx, px) {
        px.heading = (0, Px.C)(xx.heading - this.yawOffset), px.pitch = (0, Px.l)(xx.pitch - this.pitchOffset)
      }
    }
    const vx = 1e-6;

    function dx(xx) {
      return Math.sqrt(xx[0] * xx[0] + xx[1] * xx[1] + xx[2] * xx[2])
    }

    function Yx(xx, px, gx, Zx, Px) {
      const Ux = Px * Px,
        bx = Ux * Px;
      return (2 * bx - 3 * Ux + 1) * xx + (bx - 2 * Ux + Px) * px + (-2 * bx + 3 * Ux) * gx + (bx - Ux) * Zx
    }

    function qx(xx, px, gx, Zx, Px) {
      const Ux = Px * Px;
      return (6 * Ux - 6 * Px) * xx + (3 * Ux - 4 * Px + 1) * px + (-6 * Ux + 6 * Px) * gx + (3 * Ux - 2 * Px) * Zx
    }

    function hx(xx, px) {
      const gx = px[0] - xx[0],
        Zx = px[1] - xx[1],
        Px = px[2] - xx[2];
      return Math.sqrt(gx * gx + Zx * Zx + Px * Px)
    }

    function nx(xx, px, gx, Zx, Px, Ux) {
      for (let bx = 0; bx < 3; bx++) Ux[bx] = Px ? xx[bx] * Zx : gx[bx] - px[bx];
      return Px && function(xx, px) {
        const gx = dx(xx);
        if (gx > px) {
          const Zx = px / gx;
          xx[0] *= Zx, xx[1] *= Zx, xx[2] *= Zx
        }
      }(Ux, 3 * hx(px, gx)), Ux
    }

    function ox(xx, px, gx, Zx) {
      for (let Px = 0; Px < 3; Px++) Zx[Px] = 6 * (px[Px] - xx[Px]) - 2 * gx[Px];
      if (dx(Zx) < vx)
        for (let Px = 0; Px < 3; Px++) Zx[Px] = px[Px] - xx[Px];
      return Zx
    }

    function Lx(xx, px) {
      return [2 * px[0] - xx[0], 2 * px[1] - xx[1], 2 * px[2] - xx[2]]
    }

    function Tx(xx, px, gx, Zx, Px, Ux, bx) {
      if (!Ux && !bx) return 0;
      const Fx = Ux ? xx : 2 * px - gx,
        fx = bx ? gx : 2 * px - xx,
        zx = Ux ? Zx : Px,
        kx = bx ? Px : Zx,
        sx = (px - Fx) / zx,
        ax = (fx - px) / kx;
      if (sx * ax <= 0) return 0;
      const wx = (fx - Fx) / (zx + kx),
        Nx = 3 * Math.min(Math.abs(sx), Math.abs(ax));
      return Math.max(-Nx, Math.min(Nx, wx))
    }

    function Cx(xx, px, gx, Zx, Px, Ux, bx) {
      const {
        u: Fx,
        segmentMs: fx
      } = xx;
      if (!xx.curved) return gx + (Zx - gx) * Fx;
      return Yx(gx, Tx(px, gx, Zx, xx.beforeMs, fx, Ux, !0) * fx, Zx, Tx(gx, Zx, Px, fx, xx.afterMs, !0, bx) * fx, Fx)
    }

    function Hx(xx) {
      return Math.abs(xx.pitch) >= Px.d
    }
    class Bx {
      constructor(xx, px, gx, Zx, Px) {
        this.nodes = xx, this.prevNodes = gx, this.nextNodes = Zx, this.tangents = void 0, this.derivative = [0, 0, 0], this.beforeAngles = {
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
        }, this.tangents = xx.map(((xx, gx) => this.nodeTangent(px, Px, gx)))
      }
      sample(xx, px, gx) {
        const {
          index: Zx,
          toIndex: Ux,
          segmentMs: bx,
          curved: Fx
        } = xx, fx = this.fromAngles, zx = this.toAngles, kx = this.nodeAngles(Zx, gx.position, px, fx), sx = this.nodeAngles(Ux, gx.position, px, zx);
        if (bx > 0 && "aim" !== kx && "aim" !== sx && this.liveTangent(xx, fx)) return gx.heading = (0, Px.C)(fx.heading), void(gx.pitch = fx.pitch);
        if ("none" === kx && "none" === sx) return;
        !Fx && bx > 0 && ("tangent" === kx && this.liveTangent(xx, fx), "tangent" === sx && this.liveTangent(xx, zx)), "none" === kx ? (0, Px.o)(zx, fx) : "none" === sx && (0, Px.o)(fx, zx);
        const ax = Fx && xx.beforeIndex >= 0 && "none" !== this.nodeAngles(xx.beforeIndex, gx.position, px, this.beforeAngles),
          wx = Fx && xx.afterIndex >= 0 && "none" !== this.nodeAngles(xx.afterIndex, gx.position, px, this.afterAngles),
          Nx = (0, Px.H)(fx.heading, zx.heading),
          lx = Cx(xx, ax ? (0, Px.H)(fx.heading, this.beforeAngles.heading) : 0, fx.heading, Nx, wx ? (0, Px.H)(Nx, this.afterAngles.heading) : 0, ax, wx);
        gx.heading = (0, Px.C)(lx), gx.pitch = (0, Px.l)(Cx(xx, this.beforeAngles.pitch, fx.pitch, zx.pitch, this.afterAngles.pitch, ax, wx))
      }
      nodeAngles(xx, px, gx, Zx) {
        const Px = this.rawNodeAngles(xx, px, gx, Zx);
        return "none" !== Px && Hx(Zx) && !this.borrowHeading(this.prevNodes[xx], px, gx, Zx) && this.borrowHeading(this.nextNodes[xx], px, gx, Zx), Px
      }
      borrowHeading(xx, px, gx, Zx) {
        const Px = this.borrowedAngles;
        return !(xx < 0 || "none" === this.rawNodeAngles(xx, px, gx, Px) || Hx(Px)) && (Zx.heading = Px.heading, !0)
      }
      rawNodeAngles(xx, px, gx, Zx) {
        const Ux = this.nodes[xx].keyframe;
        if (Ux.lookDirection) return (0, Px.r)(Ux.lookDirection, Zx), "aim";
        if (void 0 !== Ux.lookAt) {
          const xx = gx(Ux.lookAt);
          if (xx) return (0, Px.A)(px, xx, Zx), "aim"
        }
        const bx = this.tangents[xx];
        return bx ? ((0, Px.o)(bx, Zx), "tangent") : "none"
      }
      liveTangent(xx, px) {
        const gx = this.nodes[xx.index].position,
          Zx = this.nodes[xx.toIndex].position,
          Ux = this.derivative;
        for (let Px = 0; Px < 3; Px++) Ux[Px] = qx(gx[Px], xx.fromTangent[Px], Zx[Px], xx.toTangent[Px], xx.u);
        return dx(Ux) > 1e-9 ? ((0, Px.r)(Ux, px), !0) : !(hx(gx, Zx) < vx) && ((0, Px.r)(ox(gx, Zx, xx.u < .5 ? xx.toTangent : xx.fromTangent, Ux), px), !0)
      }
      nodeTangent(xx, px, gx) {
        var Zx;
        const Ux = xx[gx];
        if (dx(Ux) > 1e-9) return (0, Px.r)(Ux, {
          heading: 0,
          pitch: 0
        });
        const bx = null !== (Zx = this.restDirectionTo(gx, gx + 1, xx, px)) && void 0 !== Zx ? Zx : this.restDirectionTo(gx, gx - 1, xx, px);
        return bx ? (0, Px.r)(bx, {
          heading: 0,
          pitch: 0
        }) : null
      }
      restDirectionTo(xx, px, gx, Zx) {
        const Px = this.nodes[xx],
          Ux = this.nodes[px];
        if (!Ux || hx(Px.position, Ux.position) < vx) return null;
        const [bx, Fx] = px > xx ? [Px, Ux] : [Ux, Px], fx = nx(gx[px], bx.position, Fx.position, Fx.timeMs - bx.timeMs, Zx, [0, 0, 0]);
        return ox(bx.position, Fx.position, fx, [0, 0, 0])
      }
    }

    function ex(xx, px) {
      const gx = xx.lookDirection || px.lookDirection ? function(xx, px) {
        if (!xx || !px) return xx === px;
        const gx = dx(xx),
          Zx = dx(px);
        return Math.hypot(xx[0] / gx - px[0] / Zx, xx[1] / gx - px[1] / Zx, xx[2] / gx - px[2] / Zx) < vx
      }(xx.lookDirection, px.lookDirection) : (Zx = xx.lookAt, Px = px.lookAt, "object" !== typeof Zx || "object" !== typeof Px ? Zx === Px : hx(Zx, Px) < vx);
      var Zx, Px;
      return hx(xx.position, px.position) < vx && xx.fov === px.fov && gx
    }
    class Xx {
      constructor(xx, px, gx) {
        if (this.smooth = px, this.nodes = void 0, this.velocities = void 0, this.prevNodes = void 0, this.nextNodes = void 0, this.prevGaps = void 0, this.nextGaps = void 0, this.loopMs = void 0, this.aim = void 0, this.segment = {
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
        for (let Ux = 1; Ux < xx.length; Ux++)
          if (!(xx[Ux].timeMs > xx[Ux - 1].timeMs)) throw new Error("Camera path keyframe times must strictly increase");
        this.nodes = xx.map((xx => {
          var px;
          return {
            timeMs: xx.timeMs,
            position: [...xx.position],
            keyframe: xx,
            easing: (0, Ux.n)(null !== (px = xx.easing) && void 0 !== px ? px : "linear")
          }
        }));
        const Zx = this.nodes[0],
          Px = this.nodes[this.nodes.length - 1],
          bx = gx && this.nodes.length > 1;
        bx && !ex(Zx.keyframe, Px.keyframe) && this.nodes.push({
          ...Zx,
          timeMs: Px.timeMs + (Px.timeMs - Zx.timeMs) / (this.nodes.length - 1)
        }), this.loopMs = bx ? this.nodes[this.nodes.length - 1].timeMs - Zx.timeMs : 0, this.prevNodes = this.nodes.map(((xx, px) => this.neighbour(px, -1))), this.nextNodes = this.nodes.map(((xx, px) => this.neighbour(px, 1))), this.prevGaps = this.prevNodes.map(((xx, px) => xx >= 0 ? this.gapMs(px, -1) : 0)), this.nextGaps = this.nextNodes.map(((xx, px) => xx >= 0 ? this.gapMs(px, 1) : 0)), this.velocities = this.nodes.map(((xx, px) => {
          const gx = this.prevNodes[px],
            Zx = this.nextNodes[px];
          return function(xx, px, gx, Zx, Px, Ux) {
            if (Ux[0] = 0, Ux[1] = 0, Ux[2] = 0, !xx && !gx) return Ux;
            const bx = null !== xx && void 0 !== xx ? xx : Lx(null !== gx && void 0 !== gx ? gx : px, px),
              Fx = null !== gx && void 0 !== gx ? gx : Lx(null !== xx && void 0 !== xx ? xx : px, px),
              fx = xx ? Zx : Px,
              zx = gx ? Px : Zx,
              kx = hx(bx, px),
              sx = hx(px, Fx);
            if (kx < vx || sx < vx) return Ux;
            const ax = Math.sqrt(kx),
              wx = Math.sqrt(sx),
              Nx = (ax + wx) / (fx + zx);
            for (let lx = 0; lx < 3; lx++) {
              const xx = (px[lx] - bx[lx]) / ax - (Fx[lx] - bx[lx]) / (ax + wx) + (Fx[lx] - px[lx]) / wx;
              Ux[lx] = xx * Nx
            }
            return Ux
          }(gx >= 0 ? this.nodes[gx].position : null, xx.position, Zx >= 0 ? this.nodes[Zx].position : null, this.prevGaps[px], this.nextGaps[px], [0, 0, 0])
        })), this.aim = new Bx(this.nodes, this.velocities, this.prevNodes, this.nextNodes, px)
      }
      sample(xx, px, gx, Zx) {
        const Px = this.findSegment(this.pathTime(xx));
        this.samplePosition(Px, Zx.position), this.aim.sample(Px, px, Zx);
        const {
          beforeIndex: Ux,
          afterIndex: bx
        } = Px;
        Zx.fov = Cx(Px, Ux >= 0 ? this.fovAt(Ux, gx) : 0, this.fovAt(Px.index, gx), this.fovAt(Px.toIndex, gx), bx >= 0 ? this.fovAt(bx, gx) : 0, Ux >= 0, bx >= 0)
      }
      pathTime(xx) {
        const px = this.nodes[0].timeMs;
        if (this.loopMs <= 0 || xx <= px) return xx;
        const gx = xx - px;
        return px + gx - this.loopMs * Math.floor(gx / this.loopMs)
      }
      findSegment(xx) {
        const px = this.nodes,
          gx = this.segment;
        let Zx = gx.index;
        for (xx < px[Zx].timeMs && (Zx = 0); Zx < px.length - 2 && px[Zx + 1].timeMs <= xx;) Zx++;
        const Px = Math.min(Zx + 1, px.length - 1),
          bx = px[Px].timeMs - px[Zx].timeMs;
        return gx.index = Zx, gx.toIndex = Px, gx.segmentMs = bx, gx.u = bx > 0 ? (0, Ux.m)((xx - px[Zx].timeMs) / bx, px[Zx].easing) : 1, gx.curved = this.smooth && bx > 0, gx.beforeIndex = this.prevNodes[Zx], gx.afterIndex = this.nextNodes[Px], gx.beforeMs = this.prevGaps[Zx], gx.afterMs = this.nextGaps[Px], gx
      }
      samplePosition(xx, px) {
        const {
          fromTangent: gx,
          toTangent: Zx,
          curved: Px
        } = xx, Ux = this.nodes[xx.index].position, bx = this.nodes[xx.toIndex].position;
        nx(this.velocities[xx.index], Ux, bx, xx.segmentMs, Px, gx), nx(this.velocities[xx.toIndex], Ux, bx, xx.segmentMs, Px, Zx);
        const Fx = xx.u;
        for (let fx = 0; fx < 3; fx++) px[fx] = Px ? Yx(Ux[fx], gx[fx], bx[fx], Zx[fx], Fx) : Ux[fx] + (bx[fx] - Ux[fx]) * Fx
      }
      fovAt(xx, px) {
        var gx;
        return null !== (gx = this.nodes[xx].keyframe.fov) && void 0 !== gx ? gx : px
      }
      neighbour(xx, px) {
        const gx = this.nodes.length - 1,
          Zx = xx + px;
        return Zx >= 0 && Zx <= gx ? Zx : this.loopMs <= 0 || gx < 2 ? -1 : Zx < 0 ? gx - 1 : 1
      }
      gapMs(xx, px) {
        const gx = this.nodes.length - 1;
        if (1 === px) {
          const px = xx === gx ? 0 : xx;
          return this.nodes[px + 1].timeMs - this.nodes[px].timeMs
        }
        const Zx = 0 === xx ? gx : xx;
        return this.nodes[Zx].timeMs - this.nodes[Zx - 1].timeMs
      }
    }

    function yx(xx, px, gx) {
      return null !== gx && Number.isFinite(gx) ? (xx.set(px, gx), gx) : xx.get(px)
    }
    class Dx {
      constructor(xx) {
        this.ys = xx, this.lastFeet = new Map, this.lastAimPoints = new Map, this.lastHeadings = new Map, this.lastPitches = new Map, this.lastLookHeadings = new Map, this.readFeet = void 0, this.readAimPoint = void 0, this.readFeet = px => xx.getEntityPosition(px), this.readAimPoint = px => xx.getEntityAimPoint(px)
      }
      aimPoint(xx) {
        return "string" !== typeof xx ? (0, fx.p)(xx, 3) ? xx : null : this.resolve(xx, this.readAimPoint, this.lastAimPoints)
      }
      currentAimPoint(xx) {
        const px = "string" === typeof xx ? this.ys.getEntityAimPoint(xx) : xx;
        return px && (0, fx.p)(px, 3) ? px : null
      }
      feetPosition(xx) {
        return this.resolve(xx, this.readFeet, this.lastFeet)
      }
      heading(xx) {
        const px = yx(this.lastHeadings, xx, this.ys.getEntityHeading(xx));
        return void 0 !== px ? px : xx === this.ys.localPlayerId ? 0 : this.heading(this.ys.localPlayerId)
      }
      pitch(xx) {
        var px;
        return null !== (px = yx(this.lastPitches, xx, this.ys.getEntityPitch(xx))) && void 0 !== px ? px : 0
      }
      lookHeading(xx) {
        var px;
        return null !== (px = yx(this.lastLookHeadings, xx, this.ys.getEntityLookHeading(xx))) && void 0 !== px ? px : this.heading(xx)
      }
      resolve(xx, px, gx) {
        const Zx = px(xx);
        let Px = gx.get(xx);
        return Zx && (0, fx.p)(Zx, 3) ? (Px || (Px = [0, 0, 0], gx.set(xx, Px)), Px[0] = Zx[0], Px[1] = Zx[1], Px[2] = Zx[2], Px) : Px || (xx === this.ys.localPlayerId ? null : this.resolve(this.ys.localPlayerId, px, gx))
      }
    }
    const Jx = 20 * Math.PI / 180,
      Qx = Math.cos(Jx);
    class Kx {
      constructor() {
        this.distance = -1, this.nearest = new Float64Array(8).fill(1 / 0), this.nearestDir = new Float64Array(24), this.slice = 0, this.sliceLeftMs = 50
      }
      update(xx, px, gx, Zx) {
        this.advance(Zx);
        const Px = this.slice;
        xx < px && (xx < this.nearest[Px] || !this.holdsAlong(Px, gx)) && (this.nearest[Px] = xx, this.nearestDir.set(gx, 3 * Px));
        let Ux = Math.min(xx, px);
        for (let fx = 0; fx < 8; fx++) this.nearest[fx] < Ux && this.holdsAlong(fx, gx) && (Ux = this.nearest[fx]);
        const bx = this.distance,
          Fx = bx < 0 || Ux <= bx ? Ux : Ux + (bx - Ux) * Math.exp(-Zx / 150);
        return px - Fx < .001 ? (this.reset(), px) : (this.distance = Fx, Fx)
      }
      reset() {
        this.distance = -1, this.clearHold()
      }
      iJ(xx) {
        this.distance = xx.distance, this.nearest.set(xx.nearest), this.nearestDir.set(xx.nearestDir), this.slice = xx.slice, this.sliceLeftMs = xx.sliceLeftMs
      }
      clearHold() {
        this.nearest.fill(1 / 0), this.slice = 0, this.sliceLeftMs = 50
      }
      holdsAlong(xx, px) {
        const gx = 3 * xx;
        return px[0] * this.nearestDir[gx] + px[1] * this.nearestDir[gx + 1] + px[2] * this.nearestDir[gx + 2] >= Qx
      }
      advance(xx) {
        if (xx >= 400) this.clearHold();
        else
          for (this.sliceLeftMs -= xx; this.sliceLeftMs <= 0;) this.slice = (this.slice + 1) % 8, this.nearest[this.slice] = 1 / 0, this.sliceLeftMs += 50
      }
    }

    function Wx(xx) {
      return {
        heading: xx.heading,
        pitch: xx.pitch
      }
    }

    function tx(xx, px) {
      Number.isFinite(xx.heading) && Number.isFinite(xx.pitch) || (0, Px.o)(px, xx)
    }

    function Ox(xx, px, gx, Zx, Ux) {
      if (px) return void(0, Px.r)(px, Ux);
      const bx = Zx.aimPoint(gx);
      bx && (0, Px.A)(xx, bx, Ux)
    }
    class Vx {
      constructor(xx, px, gx, Zx) {
        this.settings = xx, this.ys = px, this.targets = gx, this.base = void 0, this.base = Wx(Zx)
      }
      update(xx, px, gx) {
        var Zx;
        const Px = this.settings;
        (0, fx.g)(Px.position, gx.position), Ox(Px.position, Px.lookDirection, null !== (Zx = Px.lookAt) && void 0 !== Zx ? Zx : this.ys.localPlayerId, this.targets, this.base), px.apply(this.base, gx), gx.fov = Nx(Px, this.ys)
      }
      continueFrom(xx) {
        xx instanceof Vx && (0, Px.o)(xx.base, this.base)
      }
      reset(xx) {
        tx(this.base, xx)
      }
    }
    class Mx {
      constructor(xx, px, gx, Zx) {
        this.settings = xx, this.ys = px, this.targets = gx, this.base = void 0, this.goal = void 0, this.lastFeet = [0, 0, 0], this.foundFeet = !1, this.smoothed = [0, 0, 0], this.TI = [0, 0, 0], this.started = !1, this.pull = new Kx, this.toCamera = [0, 0, 0], this.aimOrigin = [0, 0, 0], this.eyeHeading = NaN, this.eyePitch = NaN, this.drag = new kx.d, this.dragged = {
          heading: 0,
          pitch: 0
        }, this.base = Wx(Zx), this.goal = [...Zx.position]
      }
      update(xx, px, gx, Zx) {
        var Ux, bx;
        const Fx = this.settings,
          zx = null !== (Ux = Fx.target) && void 0 !== Ux ? Ux : this.ys.localPlayerId,
          kx = this.targets.feetPosition(zx),
          sx = "eye" === Fx.anchor,
          ax = sx && !Fx.lookDirection && void 0 === Fx.lookAt;
        this.drag.update(Zx);
        let wx = !1;
        var Ix, cx;
        kx && (wx = this.foundFeet && hx(this.lastFeet, kx) > 32 + .1 * xx, (0, fx.g)(kx, this.lastFeet), this.foundFeet = !0, this.placeGoal(null !== (Ix = sx ? this.targets.aimPoint(zx) : null) && void 0 !== Ix ? Ix : kx, zx), ax || this.drag.orbit(this.goal, null !== (cx = this.targets.aimPoint(zx)) && void 0 !== cx ? cx : kx));
        const vx = null !== (bx = Fx.smoothMs) && void 0 !== bx ? bx : 0;
        !this.started || vx < 1 || wx ? ((0, fx.g)(this.goal, this.smoothed), this.TI.fill(0), this.started = !0) : lx(this.smoothed, this.TI, this.goal, vx, xx), wx && this.pull.reset(), (0, fx.g)(this.smoothed, gx.position);
        const dx = !0 === Fx.avoidTerrain ? this.pullIn(zx, xx, gx) : 1;
        let Yx = this.goal;
        if ("target" === Fx.offsetSpace) Yx = gx.position;
        else if (dx < 1) {
          Yx = this.aimOrigin;
          for (let xx = 0; xx < 3; xx++) Yx[xx] = gx.position[xx] + (this.goal[xx] - this.smoothed[xx]) * dx
        }
        if (ax) {
          const px = this.targets.lookHeading(zx),
            gx = this.targets.pitch(zx),
            Zx = 1 - Math.exp(-xx / 50),
            Ux = (0, Px.C)(this.eyeHeading + (0, Px.G)(this.eyeHeading, px) * Zx),
            bx = this.eyePitch + (gx - this.eyePitch) * Zx,
            Fx = zx !== this.ys.localPlayerId && Number.isFinite(Ux) && Number.isFinite(bx) && !wx;
          this.eyeHeading = Fx ? Ux : (0, Px.C)(px), this.eyePitch = Fx ? bx : gx, this.base.heading = this.eyeHeading, this.base.pitch = this.eyePitch
        } else {
          var qx;
          this.eyeHeading = NaN, this.eyePitch = NaN, Ox(Yx, Fx.lookDirection, null !== (qx = Fx.lookAt) && void 0 !== qx ? qx : zx, this.targets, this.base)
        }
        px.apply(ax && this.drag.turned ? this.drag.look(this.base, this.dragged) : this.base, gx), gx.fov = Nx(Fx, this.ys)
      }
      continueFrom(xx) {
        xx instanceof Mx && (0, Zx.v)(xx.settings.target, this.settings.target) && ((0, Px.o)(xx.base, this.base), (0, fx.g)(xx.goal, this.goal), (0, fx.g)(xx.lastFeet, this.lastFeet), this.foundFeet = xx.foundFeet, (0, fx.g)(xx.smoothed, this.smoothed), (0, fx.g)(xx.TI, this.TI), this.started = xx.started, this.eyeHeading = xx.eyeHeading, this.eyePitch = xx.eyePitch, xx.settings.anchor === this.settings.anchor && this.drag.iJ(xx.drag), !0 === xx.settings.avoidTerrain && this.pull.iJ(xx.pull))
      }
      reset(xx) {
        tx(this.base, xx), this.TI.fill(0), this.started = !1, this.pull.reset(), this.eyeHeading = NaN, this.eyePitch = NaN
      }
      pullIn(xx, px, gx) {
        const Zx = this.targets.aimPoint(xx),
          Px = gx.position,
          Ux = Zx ? hx(Zx, Px) : NaN;
        if (!Zx || !(Ux > 0)) return this.pull.reset(), 1;
        const bx = this.toCamera;
        for (let fx = 0; fx < 3; fx++) bx[fx] = (Px[fx] - Zx[fx]) / Ux;
        const Fx = this.pull.update(function(xx, px, gx, Zx) {
          const Px = xx.raycastTerrain(px, gx, Zx);
          return null !== Px && Number.isFinite(Px) ? Math.min(Zx, Math.max(0, Px - .2)) : Zx
        }(this.ys, Zx, bx, Ux), Ux, bx, px);
        if (Fx >= Ux) return 1;
        for (let fx = 0; fx < 3; fx++) Px[fx] = Zx[fx] + bx[fx] * Fx;
        return Fx / Ux
      }
      placeGoal(xx, px) {
        const gx = this.settings.offset;
        let Zx = gx[0],
          Px = gx[2];
        if ("target" === this.settings.offsetSpace) {
          const xx = this.targets.heading(px),
            Ux = Math.cos(xx),
            bx = Math.sin(xx);
          Zx = gx[0] * Ux + gx[2] * bx, Px = -gx[0] * bx + gx[2] * Ux
        }
        this.goal[0] = xx[0] + Zx, this.goal[1] = xx[1] + gx[1], this.goal[2] = xx[2] + Px
      }
    }
    class Gx {
      constructor(xx, px, gx, Zx) {
        var Px, Ux;
        this.settings = xx, this.ys = px, this.sampler = void 0, this.base = void 0, this.resolveTarget = void 0, this.elapsedMs = 0, this.sampler = xx.keyframes.length > 0 ? new Xx(xx.keyframes, null === (Px = xx.smooth) || void 0 === Px || Px, null !== (Ux = xx.loop) && void 0 !== Ux && Ux) : null, this.base = (0, fx.d)(Zx, (0, fx.k)()), this.resolveTarget = xx => gx.aimPoint(xx)
      }
      update(xx, px, gx) {
        this.elapsedMs += xx;
        const Zx = Nx(this.settings, this.ys);
        this.sampler ? this.sampler.sample(this.elapsedMs, this.resolveTarget, Zx, this.base) : this.base.fov = Zx, (0, fx.g)(this.base.position, gx.position), gx.fov = this.base.fov, px.apply(this.base, gx)
      }
      continueFrom(xx) {
        xx instanceof Gx && (0, Zx.v)(xx.settings.keyframes, this.settings.keyframes) && (this.elapsedMs = xx.elapsedMs, (0, fx.d)(xx.base, this.base))
      }
      reset(xx) {
        tx(this.base, xx), Number.isFinite(this.elapsedMs) || (this.elapsedMs = 0)
      }
    }

    function Sx(xx, px) {
      return (0, Zx.z)(xx, px)
    }
    class ux {
      constructor(xx, px, gx) {
        var Zx;
        this.settings = xx, this.ys = px, this.pose = void 0, this.lastGoodPose = void 0, this.look = void 0, this.targets = void 0, this.mode = void 0, this.warnedNonFinite = !1;
        const Px = null !== gx && gx.settings.mode === xx.mode,
          Ux = Px ? gx.pose : px.getDefaultPose();
        this.pose = (0, fx.d)(Ux, (0, fx.k)()), this.lastGoodPose = (0, fx.d)(Px ? gx.lastGoodPose : Ux, (0, fx.k)()), this.look = new cx(xx.playerLook), this.targets = null !== (Zx = null === gx || void 0 === gx ? void 0 : gx.targets) && void 0 !== Zx ? Zx : new Dx(px);
        const bx = (0, fx.d)(Ux, (0, fx.k)());
        Px && gx.look.unapply(bx, bx), this.mode = function(xx, px, gx, Zx) {
          switch (xx.mode) {
            case "fixed":
              return new Vx(xx, px, gx, Zx);
            case "follow":
              return new Mx(xx, px, gx, Zx);
            case "path":
              return new Gx(xx, px, gx, Zx);
            case "frame":
              return new Ix(xx, px, gx, Zx)
          }
        }(xx, px, this.targets, bx), Px && (this.look.continueFrom(gx.look), this.mode.continueFrom(gx.mode))
      }
      update(xx, px) {
        return this.look.update(xx, px), this.mode.update(xx, this.look, this.pose, px), (0, fx.l)(this.pose) ? (0, fx.d)(this.pose, this.lastGoodPose) : (this.warnedNonFinite || (console.warn("Scripted camera produced a non-finite pose; holding the last good one"), this.warnedNonFinite = !0), (0, fx.d)(this.lastGoodPose, this.pose), this.mode.reset((0, fx.l)(this.lastGoodPose) ? this.lastGoodPose : this.ys.getDefaultPose())), this.pose
      }
    }

    function ix(xx) {
      return [0, 0, xx[2], xx[3]]
    }
    class rx {
      constructor(xx) {
        this.ys = xx, this.settings = {
          mode: "default"
        }, this.pending = null, this.fade = new Fx, this.shot = null, this.blend = null, this.mixed = (0, fx.k)(), this.output = (0, fx.k)(), this.hasOutput = !1, this.loadingPositions = [], this.loadingSlots = Array.from({
          length: 3
        }, (() => [0, 0, 0]))
      }
      setSettings(xx) {
        const px = (0, zx.b)(xx);
        if ((0, Zx.v)(px, this.pending ? this.pending.settings : this.settings)) return;
        const gx = Sx(this.settings, px);
        if (void 0 !== px.transition && !gx) return this.pending = {
          settings: px,
          shot: "default" === px.mode ? null : new ux(px, this.ys, null)
        }, void this.fade.fadeOut(px.transition);
        const Px = null !== this.pending;
        this.pending = null, !Px && gx || this.fade.fadeIn(Zx.o.minTransitionFadeMs), this.show(px, !1)
      }
      show(xx, px) {
        var gx, Px;
        if ((0, Zx.v)(xx, this.settings)) return;
        const bx = !px && Sx(this.settings, xx);
        this.settings = xx;
        const Fx = null !== this.blend && this.blend.elapsedMs > 0,
          zx = (0, fx.d)(this.hasOutput ? this.output : this.ys.getDefaultPose(), (0, fx.k)());
        if (this.shot = "default" === xx.mode ? null : new ux(xx, this.ys, px ? null : this.shot), bx) return;
        const kx = px || !this.shot && !this.hasOutput ? 0 : null !== (gx = xx.blendInMs) && void 0 !== gx ? gx : 0;
        if (kx <= 0) return void(this.blend = null);
        const sx = (0, Ux.n)(null !== (Px = xx.blendEasing) && void 0 !== Px ? Px : "easeInOut");
        this.blend = {
          from: zx,
          fromScripted: this.hasOutput,
          headingDelta: NaN,
          elapsedMs: 0,
          durationMs: kx,
          easing: Fx ? ix(sx) : sx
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
      update(xx, px) {
        const gx = Number.isFinite(xx) && xx > 0 ? xx : 0;
        if (this.fade.advance(gx) && null !== this.pending) {
          const {
            settings: xx
          } = this.pending;
          this.pending = null, this.show(xx, !0)
        }
        this.loadingPositions.length = 0;
        const Zx = this.pending;
        if (null !== Zx && void 0 !== Zx && Zx.shot) {
          const xx = "path" === Zx.settings.mode ? 0 : gx;
          this.noteLoadingPosition(Zx.shot.update(xx, fx.b).position)
        }
        if (!this.isActive()) return this.hasOutput = !1, null;
        const bx = this.shot ? this.shot.update(gx, px) : this.ys.getDefaultPose();
        this.shot && this.noteLoadingPosition(bx.position);
        const Fx = this.blend;
        if (!Fx) return this.writeOutput(bx);
        Fx.elapsedMs += gx;
        const zx = Math.min(1, Fx.elapsedMs / Fx.durationMs);
        if (Fx.headingDelta = Number.isFinite(Fx.headingDelta) ? (0, Px.H)(Fx.headingDelta, bx.heading - Fx.from.heading) : (0, Px.G)(Fx.from.heading, bx.heading), (0, fx.t)(Fx.from, bx, Fx.headingDelta, (0, Ux.m)(zx, Fx.easing), this.mixed), zx >= 1) {
          if (this.blend = null, !this.shot) return this.hasOutput = !1, null
        } else Fx.fromScripted && this.noteLoadingPosition(Fx.from.position);
        return this.writeOutput(this.mixed)
      }
      noteLoadingPosition(xx) {
        if (xx.every(Number.isFinite)) {
          const px = this.loadingPositions;
          px.push((0, fx.g)(xx, this.loadingSlots[px.length]))
        }
      }
      writeOutput(xx) {
        const px = this.output;
        (0, fx.l)(xx) ? (0, fx.d)(xx, px) : this.hasOutput || (0, fx.d)(this.ys.getDefaultPose(), px), px.pitch = (0, Px.l)(px.pitch);
        const gx = this.ys.getDefaultFov(),
          Ux = Number.isFinite(gx) && gx > 0 && gx < 180,
          bx = Ux ? Math.min(Zx.o.minFov, gx) : Zx.o.minFov,
          Fx = Ux ? Math.max(Zx.o.maxFov, gx) : Zx.o.maxFov;
        return px.fov = Number.isFinite(px.fov) ? Math.min(Fx, Math.max(bx, px.fov)) : Fx, this.hasOutput = !0, px
      }
    }
  },
  42905: (xx, px, gx) => {
    gx.d(px, {
      b: () => Px,
      d: () => Fx,
      g: () => bx,
      k: () => Ux,
      l: () => zx,
      p: () => fx,
      t: () => kx
    });
    var Zx = gx(40247);
    const Px = {
      dW: 0,
      DW: 0
    };

    function Ux() {
      return {
        position: [0, 0, 0],
        heading: 0,
        pitch: 0,
        fov: 0
      }
    }

    function bx(xx, px) {
      return px[0] = xx[0], px[1] = xx[1], px[2] = xx[2], px
    }

    function Fx(xx, px) {
      return bx(xx.position, px.position), px.heading = xx.heading, px.pitch = xx.pitch, px.fov = xx.fov, px
    }

    function fx(xx, px) {
      return Array.isArray(xx) && xx.length === px && xx.every(Number.isFinite)
    }

    function zx(xx) {
      return fx(xx.position, 3) && Number.isFinite(xx.heading) && Number.isFinite(xx.pitch) && Number.isFinite(xx.fov)
    }

    function kx(xx, px, gx, Px, Ux) {
      for (let Zx = 0; Zx < 3; Zx++) Ux.position[Zx] = xx.position[Zx] + (px.position[Zx] - xx.position[Zx]) * Px;
      return Ux.heading = (0, Zx.C)(xx.heading + gx * Px), Ux.pitch = xx.pitch + (px.pitch - xx.pitch) * Px, Ux.fov = xx.fov + (px.fov - xx.fov) * Px, Ux
    }
  },
  42934: (xx, px, gx) => {
    gx.d(px, {
      b: () => ox,
      c: () => wx
    });
    var Zx = gx(42926),
      Px = gx(42905);
    const Ux = Zx.i,
      bx = Zx.p,
      Fx = Zx.l;

    function fx(xx, px, gx, Zx) {
      return Number.isFinite(xx) ? Math.min(gx, Math.max(px, xx)) : Zx
    }

    function zx(xx, px, gx) {
      return void 0 !== xx && Number.isFinite(xx) ? Math.min(gx, Math.max(px, xx)) : void 0
    }

    function kx(xx) {
      const px = Zx.o.maxCoordinate;
      return [Math.min(px, Math.max(-px, xx[0])), Math.min(px, Math.max(-px, xx[1])), Math.min(px, Math.max(-px, xx[2]))]
    }

    function sx(xx) {
      return "string" === typeof xx ? xx : (0, Px.p)(xx, 3) ? kx(xx) : void 0
    }
    const ax = new RegExp(Zx.s);

    function wx(xx) {
      return "string" === typeof xx && ax.test(xx)
    }

    function Nx(xx) {
      const px = [];
      if (!Array.isArray(xx)) return px;
      for (const gx of xx.slice(0, Zx.o.maxFrameTargets)) {
        const xx = sx(gx);
        void 0 === xx || "string" === typeof xx && !wx(xx) || px.push(xx)
      }
      return px
    }

    function lx(xx) {
      if (!(0, Px.p)(xx, 3)) return;
      const px = Math.max(Math.abs(xx[0]), Math.abs(xx[1]), Math.abs(xx[2])),
        gx = Math.hypot(xx[0] / px, xx[1] / px, xx[2] / px);
      return 0 === px || px * gx < Zx.o.minDirectionLength ? void 0 : [xx[0] / px / gx, xx[1] / px / gx, xx[2] / px / gx]
    }

    function Ix(xx) {
      if (void 0 !== xx) return "string" === typeof xx ? Ux.includes(xx) ? xx : void 0 : (0, Px.p)(xx, 4) ? [fx(xx[0], 0, 1, 0), fx(xx[1], Zx.o.minEasingY, Zx.o.maxEasingY, 0), fx(xx[2], 0, 1, 1), fx(xx[3], Zx.o.minEasingY, Zx.o.maxEasingY, 1)] : "linear"
    }

    function cx(xx) {
      if (xx) return {
        maxYaw: fx(xx.maxYaw, 0, Zx.o.maxPlayerLook, 0),
        maxPitch: fx(xx.maxPitch, 0, Zx.o.maxPlayerLook, 0),
        returnMs: zx(xx.returnMs, 0, Zx.o.maxReturnMs)
      }
    }
    const vx = new RegExp(Zx.e);

    function dx(xx) {
      var px;
      if ("object" !== typeof xx || null === xx) return;
      const gx = Zx.o.maxTransitionMs,
        Px = Zx.o.minTransitionFadeMs;
      return {
        colour: "string" === typeof xx.colour && vx.test(xx.colour) ? xx.colour : Zx.h,
        outMs: fx(xx.outMs, Px, gx, Px),
        holdMs: fx(null !== (px = xx.holdMs) && void 0 !== px ? px : 0, 0, gx, 0),
        inMs: fx(xx.inMs, Px, gx, Px)
      }
    }

    function Yx(xx) {
      return !0 === xx || void 0
    }

    function qx(xx) {
      if ("object" !== typeof xx || null === xx) return !1;
      const px = xx.lookAt;
      return Number.isFinite(xx.timeMs) && (0, Px.p)(xx.position, 3) && (void 0 === px || "string" === typeof px || (0, Px.p)(px, 3))
    }

    function hx(xx) {
      return {
        ...xx,
        timeMs: fx(xx.timeMs, 0, Zx.o.maxPathMs, 0),
        position: kx(xx.position),
        lookAt: sx(xx.lookAt),
        lookDirection: lx(xx.lookDirection),
        fov: zx(xx.fov, Zx.o.minFov, Zx.o.maxFov),
        easing: Ix(xx.easing)
      }
    }

    function nx(xx) {
      const px = [];
      if (!Array.isArray(xx)) return px;
      for (const gx of xx.slice(0, Zx.o.maxKeyframes)) {
        if (!qx(gx)) continue;
        const xx = hx(gx);
        (0 === px.length || xx.timeMs > px[px.length - 1].timeMs) && px.push(xx)
      }
      return px
    }

    function ox(xx) {
      if ("object" !== typeof xx || null === xx) return {
        mode: "default"
      };
      const px = {
          blendInMs: zx(xx.blendInMs, 0, Zx.o.maxBlendInMs),
          blendEasing: Ix(xx.blendEasing),
          transition: dx(xx.transition),
          letterbox: Yx(xx.letterbox),
          hideHud: Yx(xx.hideHud)
        },
        gx = {
          mode: "default",
          ...px
        };
      if ("default" === xx.mode || "fixed" === xx.mode && !(0, Px.p)(xx.position, 3)) return gx;
      const Ux = {
        ...px,
        fov: zx(xx.fov, Zx.o.minFov, Zx.o.maxFov),
        playerFacing: (ax = xx.playerFacing, bx.includes(ax) ? ax : void 0),
        playerLook: cx(xx.playerLook)
      };
      var ax, wx, vx;
      switch (xx.mode) {
        case "fixed":
          return {
            ...xx, ...Ux, position: kx(xx.position), lookAt: sx(xx.lookAt), lookDirection: lx(xx.lookDirection)
          };
        case "follow":
          return {
            ...xx, ...Ux, target: "string" === typeof xx.target ? xx.target : void 0, anchor: (vx = xx.anchor, Fx.includes(vx) ? vx : void 0), lookAt: sx(xx.lookAt), offset: (wx = xx.offset, Array.isArray(wx) ? [fx(wx[0], -Zx.o.maxOffset, Zx.o.maxOffset, 0), fx(wx[1], -Zx.o.maxOffset, Zx.o.maxOffset, 0), fx(wx[2], -Zx.o.maxOffset, Zx.o.maxOffset, 0)] : [0, 0, 0]), lookDirection: lx(xx.lookDirection), smoothMs: zx(xx.smoothMs, 0, Zx.o.maxSmoothMs)
          };
        case "path":
          return {
            ...xx, ...Ux, keyframes: nx(xx.keyframes)
          };
        case "frame":
          return {
            ...xx, ...Ux, targets: Nx(xx.targets), viewHeading: zx(xx.viewHeading, -Zx.o.maxFrameHeading, Zx.o.maxFrameHeading), viewElevation: zx(xx.viewElevation, 0, Zx.o.maxFrameElevation), padding: zx(xx.padding, 0, Zx.o.maxFrameDistance), closestDistance: zx(xx.closestDistance, 0, Zx.o.maxFrameDistance), furthestDistance: zx(xx.furthestDistance, 0, Zx.o.maxFrameDistance), smoothMs: zx(xx.smoothMs, 0, Zx.o.maxSmoothMs)
          };
        default:
          return gx
      }
    }
  },
  42966: (xx, px, gx) => {
    gx.d(px, {
      e: () => Zx
    });
    const Zx = {
      message: [{
        translationKey: "general:bunnyHoppingDisabled"
      }],
      timeoutLength: 2e3,
      type: "Error"
    }
  },
  42692: (xx, px, gx) => {
    function Zx(xx, px) {
      return Number.isFinite(xx) ? xx : px
    }
    gx.d(px, {
      d: () => Zx
    })
  },
  42862: (xx, px, gx) => {
    function Zx(xx, px) {
      return px.set(xx), px
    }
    gx.d(px, {
      d: () => Zx
    })
  },
  42690: (xx, px, gx) => {
    gx.d(px, {
      e: () => bx,
      f: () => Fx
    });
    var Zx = gx(42692);
    const Px = "lavaEnter",
      Ux = "lavaExit",
      bx = [Px, Ux];
    class Fx {
      constructor(xx) {
        this.host = xx, this.primed = !1, this.bodyIn = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.lastEnterMs = -1 / 0, this.exitPending = !1, this.lastJumpMs = -1 / 0, this.prevEligible = !1, this.prevVy = 0, this.prevHspeed = 0
      }
      get wantsEligible() {
        return this.bodyIn || this.exitPending
      }
      Hs(xx) {
        const px = xx.bodyInLava,
          gx = this.prevVy,
          Px = this.prevHspeed;
        this.prevVy = (0, Zx.d)(xx.pW, 0), this.prevHspeed = (0, Zx.d)(xx.hspeed, 0);
        const bx = this.prevEligible;
        this.prevEligible = xx.eligible, this.primed || (this.primed = !0, this.bodyIn = px, this.inSinceMs = px ? xx.nowMs : 1 / 0, this.outSinceMs = px ? 1 / 0 : -1 / 0, this.lastJumpMs = xx.nowMs), xx.jumped && (this.lastJumpMs = xx.nowMs), px !== this.bodyIn && (this.bodyIn = px, px ? this.enter(xx, gx, Px) : (this.outSinceMs = xx.nowMs, this.exitPending = xx.eligible && bx && !xx.jumped && xx.nowMs - this.inSinceMs >= 300, this.inSinceMs = 1 / 0)), this.exitPending && (!xx.eligible || xx.jumped ? this.exitPending = !1 : xx.nowMs - this.outSinceMs >= 700 && (this.exitPending = !1, this.host.play(Ux, .22, .95 + .1 * this.host.random())))
      }
      reset() {
        this.primed = !1, this.bodyIn = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.lastEnterMs = -1 / 0, this.exitPending = !1, this.lastJumpMs = -1 / 0, this.prevEligible = !1, this.prevVy = 0, this.prevHspeed = 0
      }
      enter(xx, px, gx) {
        const Ux = xx.nowMs - this.outSinceMs;
        if (this.outSinceMs = 1 / 0, this.inSinceMs = xx.nowMs, this.exitPending = !1, !xx.eligible || !(xx.nowMs - this.lastJumpMs >= 1e3) || !(Ux >= 1e3) || !(xx.nowMs - this.lastEnterMs >= 1e3)) return;
        this.lastEnterMs = xx.nowMs;
        const bx = Math.max(-Math.min((0, Zx.d)(xx.pW, px), px), .5 * Math.max((0, Zx.d)(xx.hspeed, gx), gx)),
          Fx = Math.min(1, Math.max(0, (0, Zx.d)(bx, 0) / 15));
        this.host.play(Px, .3 + (.55 - .3) * Fx, .95 + .1 * this.host.random())
      }
    }
  },
  42697: (xx, px, gx) => {
    gx.d(px, {
      e: () => Ux
    });
    var Zx = gx(42690),
      Px = gx(42701);
    const Ux = [...Zx.e, ...Px.e]
  },
  42853: (xx, px, gx) => {
    gx.d(px, {
      b: () => bx
    });
    var Zx = gx(3941),
      Px = gx.n(Zx);
    const Ux = [1, 1, 1];

    function bx(xx) {
      if (!xx) return [...Ux];
      try {
        const [px, gx, Zx] = Px()(xx).rgb().array();
        return [px / 255, gx / 255, Zx / 255]
      } catch (px) {
        return console.warn(`Invalid groundArrowPath colour "${xx}":`, px), [...Ux]
      }
    }
  },
  42961: (xx, px, gx) => {
    gx.d(px, {
      e: () => Fx,
      h: () => zx,
      l: () => fx
    });
    var Zx = gx(988),
      Px = gx(5004);
    const Ux = /\/textures\/skyBoxes\/(space_blue|space_lightblue|space_red_2|space_white)\/(_[np][xyz]\.jpg)$/,
      bx = 512;

    function Fx(xx) {
      var px;
      const gx = Math.min(screen.width, screen.height) * (null !== (px = (0, Zx.d)()) && void 0 !== px ? px : (0, Px.j)());
      return Math.max(window.innerHeight * (0, Px.j)(), gx) / (0, Px.l)(xx)
    }

    function fx(xx, px, gx) {
      return px / (2 * Math.tan(gx / 2)) > bx ? xx : zx(xx)
    }

    function zx(xx) {
      return xx.map((xx => xx.replace(Ux, "/textures/skyBoxes/$1/1024/$2")))
    }
  },
  42701: (xx, px, gx) => {
    gx.d(px, {
      b: () => kx,
      e: () => sx,
      i: () => ax
    });
    var Zx = gx(42692);
    const Px = "waterEnter",
      Ux = "waterDive",
      bx = "waterSwim",
      Fx = "waterUnder",
      fx = "waterMove",
      zx = "waterBubble",
      kx = [Fx, fx],
      sx = [Px, Ux, bx, zx, ...kx];
    class ax {
      constructor(xx) {
        this.host = xx, this.primed = !1, this.bodyIn = !1, this.eyeIn = !1, this.outSinceMs = -1 / 0, this.outY = 0, this.outPeak = -1 / 0, this.outLanded = !1, this.floorMs = -1 / 0, this.floorY = 0, this.lastSplashMs = -1 / 0, this.swum = 0, this.eyeOutSinceMs = -1 / 0, this.eyeInSinceMs = 1 / 0, this.looping = !1, this.loopQuietSinceMs = 1 / 0, this.speed = 0, this.speedMs = -1 / 0, this.moveLevel = 0, this.moveMs = -1 / 0, this.nextBubbleMs = 1 / 0, this.prevHspeed = 0
      }
      Hs(xx) {
        const px = xx.eligible && xx.bodyInWater,
          gx = xx.eligible && xx.eyeInWater;
        this.primed || (this.primed = !0, this.bodyIn = px, this.outSinceMs = px ? 1 / 0 : -1 / 0, this.left(xx.y, !1)), px !== this.bodyIn ? (this.bodyIn = px, px ? this.enter(xx) : (this.outSinceMs = xx.nowMs, this.left(xx.y, xx.onGround || xx.nowMs - this.floorMs <= 500 && xx.y - this.floorY <= 1.5))) : px || (xx.jumped && this.left(xx.y, !1), xx.y > this.outPeak && (this.outPeak = xx.y), this.outLanded ||= xx.onGround), px && xx.onGround && (this.floorMs = xx.nowMs, this.floorY = xx.y), px && !xx.onGround && xx.hspeed >= 1 && xx.Gb > 0 && (this.swum += xx.Gb, this.swum >= 3 && (this.swum = 0, this.host.play(bx, .1, .9 + .2 * this.host.random()))), this.swimSpeed(xx, px), this.eye(gx, px, xx.nowMs), this.prevHspeed = (0, Zx.d)(xx.hspeed, 0)
      }
      reset() {
        if (this.looping) {
          for (const xx of kx) this.host.stopLoop(xx);
          this.looping = !1
        }
        this.eyeIn = !1, this.host.muffle(!1), this.primed = !1, this.bodyIn = !1, this.swum = 0, this.loopQuietSinceMs = 1 / 0, this.eyeOutSinceMs = -1 / 0, this.eyeInSinceMs = 1 / 0, this.outPeak = -1 / 0, this.outLanded = !1, this.floorMs = -1 / 0, this.speed = 0, this.speedMs = -1 / 0, this.moveLevel = 0, this.moveMs = -1 / 0, this.nextBubbleMs = 1 / 0, this.prevHspeed = 0
      }
      left(xx, px) {
        this.outY = xx, this.outPeak = xx, this.outLanded = px
      }
      enter(xx) {
        const px = xx.nowMs - this.outSinceMs;
        this.outSinceMs = 1 / 0;
        const gx = px >= 1e3,
          Zx = this.outLanded || this.outPeak - this.outY >= 1;
        (gx || Zx) && (this.swum = 0);
        const bx = xx.nowMs - this.lastSplashMs;
        if (xx.jumped || !gx && !Zx || !(bx >= 500)) return;
        const Fx = -Math.min(xx.pW, xx.prevVy),
          fx = gx ? Math.max(Fx, Math.min(.5 * Math.max(xx.hspeed, this.prevHspeed), 14)) : Fx;
        if (!(fx >= 2)) return;
        this.lastSplashMs = xx.nowMs;
        const zx = bx >= 1e3 ? 1 : .5,
          kx = this.host.random();
        fx >= 15 ? this.host.play(Ux, zx * (.35 + .25 * Math.min(1, (fx - 15) / 9)), .92 + .08 * kx) : this.host.play(Px, zx * (.1 + (fx - 2) / 13 * .3), .95 + .15 * kx)
      }
      swimSpeed(xx, px) {
        if (!px && !this.eyeIn) return this.speed = 0, void(this.speedMs = xx.nowMs);
        const gx = Math.max(xx.hspeed, .5 * Math.abs(xx.pW)),
          Zx = Math.max(0, Math.min(1, (xx.nowMs - this.speedMs) / 250));
        this.speed += ((Number.isFinite(gx) ? gx : 0) - this.speed) * (Number.isNaN(Zx) ? 1 : Zx), this.speedMs = xx.nowMs
      }
      swimLayer(xx) {
        const px = Math.max(0, Math.min(1, (this.speed - 1) / 4.5)),
          gx = .16 * px * Math.sqrt(px),
          Zx = Math.abs(gx - this.moveLevel);
        !(Zx >= .02 || Zx > 0 && (gx <= 0 || gx >= .16)) || xx - this.moveMs < 300 || (this.moveLevel = gx, this.moveMs = xx, this.host.fadeLoop(fx, gx, 300))
      }
      eye(xx, px, gx) {
        if (xx) {
          if (this.eyeOutSinceMs = -1 / 0, !this.eyeIn) {
            if (this.eyeInSinceMs === 1 / 0 && (this.eyeInSinceMs = gx), !(gx - this.eyeInSinceMs >= 200)) return;
            if (this.eyeIn = !0, this.host.muffle(!0), !this.looping) {
              for (const xx of kx) this.host.startLoop(xx);
              this.looping = !0
            }
            this.host.fadeLoop(Fx, .06, 300), this.loopQuietSinceMs = 1 / 0, this.moveMs = -1 / 0, this.nextBubbleMs = gx + 1500 * (1 + this.host.random())
          }
          if (this.swimLayer(gx), gx >= this.nextBubbleMs) {
            this.nextBubbleMs = gx + 3e3 * (1 + 2 * this.host.random());
            const xx = .08 * (.5 + .5 * this.host.random());
            this.host.play(zx, xx, .75 + .6 * this.host.random())
          }
        } else {
          if (this.eyeInSinceMs = 1 / 0, this.eyeIn) return this.eyeOutSinceMs === -1 / 0 && (this.eyeOutSinceMs = gx), gx - this.eyeOutSinceMs >= (px ? 1e3 : 150) ? (this.eyeIn = !1, this.host.muffle(!1), this.host.fadeLoop(Fx, 0, 250), this.moveLevel > 0 && (this.host.fadeLoop(fx, 0, 250), this.moveLevel = 0), void(this.loopQuietSinceMs = gx)) : void this.swimLayer(gx);
          if (this.looping && gx - this.loopQuietSinceMs >= 3e3) {
            for (const xx of kx) this.host.stopLoop(xx);
            this.looping = !1, this.loopQuietSinceMs = 1 / 0
          }
        }
      }
    }
  },
  6814: (xx, px, gx) => {
    gx.d(px, {
      A: () => Tx,
      B: () => Cx,
      E: () => Hx,
      I: () => vx,
      K: () => bx,
      L: () => Fx,
      N: () => Lx,
      c: () => ox,
      f: () => Yx,
      h: () => ex,
      l: () => Bx,
      p: () => cx,
      r: () => hx,
      t: () => dx,
      x: () => qx
    });
    var Zx = gx(6816);
    const Px = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let Ux = Px;

    function bx(xx) {
      Ux = null !== xx && void 0 !== xx ? xx : Px
    }

    function Fx() {
      return Ux
    }
    const fx = new Set,
      zx = new Set;
    let kx = -1;
    const sx = new Set,
      ax = new Set;
    let wx = 0,
      Nx = 0;
    const lx = new Set,
      Ix = new Set;

    function cx(xx) {
      return fx.add(xx), () => {
        fx.delete(xx)
      }
    }

    function vx(xx, px) {
      for (const Zx of fx) try {
        Zx(xx)
      } catch (gx) {
        px(gx)
      }
    }

    function dx(xx) {
      return zx.add(xx), () => {
        zx.delete(xx)
      }
    }

    function Yx(xx, px) {
      const gx = kx < 0 ? 0 : xx - kx;
      kx = xx;
      for (const Px of zx) try {
        Px(gx)
      } catch (Zx) {
        px(Zx)
      }
    }

    function qx(xx) {
      return sx.add(xx), () => {
        sx.delete(xx)
      }
    }

    function hx(xx) {
      return ax.add(xx), () => {
        ax.delete(xx)
      }
    }
    let nx = 0;

    function ox(xx) {
      nx += xx
    }

    function Lx() {
      const xx = nx;
      return nx = 0, xx
    }

    function Tx(xx) {
      return lx.add(xx), () => {
        lx.delete(xx)
      }
    }

    function Cx(xx) {
      return Ix.add(xx), () => {
        Ix.delete(xx)
      }
    }

    function Hx() {
      wx = 0, Nx = 0, kx = -1
    }

    function Bx(xx, px) {
      if ("paced" === xx) return Nx += px, null;
      if ("drawn" !== xx && "skipped" !== xx) return null;
      const gx = px + Nx;
      return Nx = 0, gx
    }

    function ex(xx, px, gx, Px) {
      const Ux = (0, Zx.g)(px),
        bx = xx > 0 ? performance.now() : 0;
      for (let Zx = 0; Zx < xx; Zx++)
        for (const xx of lx) try {
          xx()
        } catch (Fx) {
          Px(Fx)
        }
      if (xx > 0 && ox(performance.now() - bx), null !== gx) {
        for (const xx of sx) try {
          xx(gx)
        } catch (Fx) {
          Px(Fx)
        }
        wx += gx
      }
      if ("drawn" === px) {
        const xx = wx;
        wx = 0;
        for (const px of ax) try {
          px(xx)
        } catch (Fx) {
          Px(Fx)
        }
      }
      for (const Zx of Ix) try {
        Zx(xx, Ux)
      } catch (Fx) {
        Px(Fx)
      }
    }
  },
  6832: (xx, px, gx) => {
    gx.d(px, {
      c: () => fx,
      g: () => Ux,
      j: () => Fx
    });
    var Zx = gx(3846),
      Px = gx(6839);

    function Ux(xx) {
      let {
        action: px,
        flags: gx
      } = xx;
      return "mid-fire" === px && 0 !== (gx & Zx.c.AltLeftClick)
    }
    const bx = new Set;

    function Fx(xx) {
      return bx.add(xx), () => {
        bx.delete(xx)
      }
    }

    function fx(xx) {
      const px = Px.d[255 & xx];
      if (void 0 === px) return;
      const gx = xx >>> 8 & 255,
        Ux = {
          action: px,
          down: 0 !== (gx & Zx.c.Down),
          flags: gx,
          press: xx >>> 16
        };
      for (const Zx of bx) Zx(Ux)
    }
  },
  6839: (xx, px, gx) => {
    gx.d(px, {
      d: () => Px,
      h: () => Ux,
      j: () => bx,
      k: () => Zx,
      n: () => Fx
    });
    const Zx = {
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
      Px = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      Ux = {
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
      bx = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      Fx = [16]
  },
  6843: (xx, px, gx) => {
    gx.d(px, {
      b: () => Fx,
      f: () => bx,
      i: () => zx
    });
    var Zx = gx(3846),
      Px = gx(3851);
    const Ux = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function bx(xx) {
      return xx instanceof HTMLElement && (!!(xx.isContentEditable || xx instanceof HTMLTextAreaElement || xx instanceof HTMLSelectElement) || xx instanceof HTMLInputElement && !Ux.has(xx.type))
    }

    function Fx(xx) {
      let px = null;
      const gx = gx => {
          const Px = bx(gx);
          Px !== px && (px = Px, xx(Zx.i.UiCapture, Zx.y.Keyboard, 0, 0, Px ? Zx.y.Keyboard : 0))
        },
        Px = xx => {
          gx(xx.target)
        },
        Ux = xx => {
          gx(xx.relatedTarget)
        },
        Fx = () => {
          gx(document.activeElement)
        },
        fx = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", Px, fx), document.addEventListener("focusout", Ux, fx), document.addEventListener("keydown", Fx, fx), gx(document.activeElement), () => {
        document.removeEventListener("focusin", Px, fx), document.removeEventListener("focusout", Ux, fx), document.removeEventListener("keydown", Fx, fx)
      }
    }
    const fx = new Map;

    function zx(xx, px) {
      var gx;
      let Zx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      fx.set(Zx, (null !== (gx = fx.get(Zx)) && void 0 !== gx ? gx : 0) & ~xx | px & xx);
      let Ux = 0;
      for (const Px of fx.values()) Ux |= Px;
      return (0, Px.J)(xx, Ux & xx)
    }
  },
  42840: (xx, px, gx) => {
    gx.d(px, {
      c: () => Px
    });
    var Zx = gx(909);

    function Px(xx, px, gx, Px, Ux, bx, Fx, fx, zx, kx, sx) {
      const ax = Zx.f.Is,
        wx = Ux - gx;
      let Nx = wx * (bx - Px);
      kx.fill(0, 0, Nx);
      for (let Zx = Math.floor((fx - 1) / ax);
        (Zx + 1) * ax > Fx; Zx--) {
        const lx = Zx * ax;
        for (let Ix = Math.floor(gx / ax); Ix * ax < Ux; Ix++) {
          const cx = Ix * ax,
            vx = Math.max(gx - cx, 0),
            dx = Math.min(Ux - cx, ax);
          for (let Ux = Math.floor(Px / ax); Ux * ax < bx; Ux++) {
            const Yx = xx(Ix, Zx, Ux);
            if (!Yx) continue;
            const qx = Ux * ax,
              hx = Math.max(Px - qx, 0),
              nx = Math.min(bx - qx, ax),
              ox = Yx.PN,
              Lx = Yx.fw,
              Tx = Lx.data;
            for (let xx = Math.min(fx - 1 - lx, ax - 1); xx >= Math.max(Fx - lx, 0); xx--) {
              const Zx = ox[xx],
                Ux = Zx === px;
              if (Ux || 0 !== zx[Zx]) {
                for (let px = vx; px < dx; px++)
                  for (let bx = hx; bx < nx; bx++) {
                    const Fx = (qx + bx - Px) * wx + cx + px - gx;
                    if (0 !== kx[Fx]) continue;
                    const fx = Ux ? Tx[Lx.index(px, xx, bx)] : Zx;
                    0 !== zx[fx] && (kx[Fx] = fx, sx[Fx] = lx + xx, Nx--)
                  }
                if (0 === Nx) return
              }
            }
          }
        }
      }
    }
  },
  36674: (xx, px, gx) => {
    gx.d(px, {
      b: () => Ux,
      c: () => Fx,
      f: () => bx,
      i: () => Px,
      k: () => Zx
    });
    const Zx = {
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
      Px = "/textures/dayNight/sun.png",
      Ux = "/textures/dayNight/moon.png",
      bx = "/textures/dayNight/stars",
      Fx = ["_px.png", "_py.png", "_pz.png", "_nx.png", "_ny.png", "_nz.png"]
  },
  42135: (xx, px, gx) => {
    gx.d(px, {
      b: () => fx,
      d: () => Ux,
      f: () => Fx,
      j: () => bx,
      k: () => zx
    });
    const Zx = 64,
      Px = 8e3,
      Ux = 20,
      bx = 10,
      Fx = 5e3,
      fx = Fx + 3e3;

    function zx(xx, px) {
      const gx = JSON.stringify(px);
      return 0 === xx.length || xx.length > Zx || gx.length > Px ? (console.error(`Not sending game message ${JSON.stringify(xx.slice(0,Zx))}: its type must be 1-${Zx} characters and its data's JSON at most ${Px} (${gx.length})`), null) : {
        mk: xx,
        Ek: gx
      }
    }
  },
  42986: (xx, px, gx) => {
    gx.d(px, {
      c: () => Ux,
      d: () => Fx
    });
    var Zx = gx(488),
      Px = gx(6026);
    const Ux = new Set(Px.m),
      bx = new Map;

    function Fx(xx, px) {
      let gx = bx.get(px);
      void 0 === gx && (gx = new Map, bx.set(px, gx));
      let Px = gx.get(xx);
      return void 0 === Px && (Px = `${xx}${(0,Zx.z)(px)}`, gx.set(xx, Px)), Px
    }
  },
  42926: (xx, px, gx) => {
    gx.d(px, {
      e: () => sx,
      h: () => ax,
      i: () => Zx,
      l: () => Px,
      o: () => zx,
      p: () => Ux,
      s: () => kx,
      v: () => fx,
      z: () => Fx
    });
    const Zx = ["linear", "easeIn", "easeOut", "easeInOut"],
      Px = ["feet", "eye"],
      Ux = ["movement", "camera", "cursor"],
      bx = ["targets", "playerFacing", "blendInMs", "blendEasing", "transition", "letterbox", "hideHud"];

    function Fx(xx, px) {
      return fx(xx, px, bx)
    }

    function fx(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      if (xx === px || Number.isNaN(xx) && Number.isNaN(px)) return !0;
      if ("object" !== typeof xx || "object" !== typeof px || null === xx || null === px || Array.isArray(xx) !== Array.isArray(px)) return !1;
      const Zx = xx,
        Px = px;
      for (const Ux of new Set([...Object.keys(Zx), ...Object.keys(Px)]))
        if (!gx.includes(Ux) && !fx(Zx[Ux], Px[Ux])) return !1;
      return !0
    }
    const zx = {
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
      kx = "^-[1-9][0-9]*$",
      sx = "^#[0-9a-fA-F]{6}$",
      ax = "#000000"
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);