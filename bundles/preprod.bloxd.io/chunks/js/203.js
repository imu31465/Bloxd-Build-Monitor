export const id = 203;
export const ids = [203];
export const modules = {
  43649: (xx, Ex, Hx) => {
    var Kx = {
      "./cape_cow_cream.png": 30732,
      "./cape_cow_normal.png": 30737,
      "./cape_creator_level1.png": 30742,
      "./cape_creator_level2.png": 30750,
      "./cape_creator_level3.png": 30758,
      "./cape_gift.png": 30761,
      "./cape_none.png": 30763,
      "./cape_pig.png": 30768,
      "./cape_sheep.png": 30770,
      "./cape_super.png": 30777,
      "./cape_super_inverted.png": 30784,
      "./cape_youtuber.png": 30788
    };

    function rx(xx) {
      var Ex = vx(xx);
      return Hx(Ex)
    }

    function vx(xx) {
      if (!Hx.o(Kx, xx)) {
        var Ex = new Error("Cannot find module '" + xx + "'");
        throw Ex.code = "MODULE_NOT_FOUND", Ex
      }
      return Kx[xx]
    }
    rx.keys = function() {
      return Object.keys(Kx)
    }, rx.resolve = vx, xx.exports = rx, rx.id = 43649
  },
  43633: (xx, Ex, Hx) => {
    function Kx(xx) {
      return void 0 === xx ? void 0 : [xx[0], xx[1], xx[2]]
    }

    function rx(xx) {
      const Ex = xx.particles;
      return {
        opts: {
          texture: Ex.texture,
          capacity: Ex.capacity,
          minLifeTime: Ex.minLifeTime,
          maxLifeTime: Ex.maxLifeTime,
          minSize: Ex.minSize,
          maxSize: Ex.maxSize,
          minEmitPower: Ex.minEmitPower,
          maxEmitPower: Ex.maxEmitPower,
          emitRate: Ex.emitRate,
          gravity: Kx(Ex.gravity),
          dir1: Kx(Ex.dir1),
          dir2: Kx(Ex.dir2),
          colorGradients: Ex.colorGradients,
          blendMode: Ex.blendMode
        },
        half: [Ex.width / 2, Ex.height / 2, Ex.depth / 2]
      }
    }
    Hx.d(Ex, {
      d: () => rx
    })
  },
  43624: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => rx,
      g: () => Kx
    });
    const Kx = 130,
      rx = {
        hat: {
          hat_0_0: 141,
          hat_0_1: 141,
          hat_0_2: 141,
          hat_0_3: 141,
          hat_0_4: 141,
          hat_0_5: 141,
          hat_0_6: 141,
          hat_13_0: 148,
          hat_13_1: 148,
          hat_13_2: 148,
          hat_13_3: 148,
          hat_13_4: 148,
          hat_13_5: 148,
          hat_13_6: 148,
          hat_14_0: 170,
          hat_14_1: 170,
          hat_14_2: 170,
          hat_14_3: 170,
          hat_14_4: 170,
          hat_14_5: 170,
          hat_14_6: 170,
          hat_15_0: 137,
          hat_15_1: 137,
          hat_15_2: 137,
          hat_15_3: 137,
          hat_15_4: 137,
          hat_15_5: 137,
          hat_15_6: 137,
          hat_16_0: 138,
          hat_16_1: 138,
          hat_16_2: 138,
          hat_16_3: 138,
          hat_16_4: 138,
          hat_16_5: 138,
          hat_17_0: 164,
          hat_17_1: 164,
          hat_17_2: 164,
          hat_17_3: 164,
          hat_17_4: 164,
          hat_18_0: 131,
          hat_18_1: 131,
          hat_18_2: 131,
          hat_18_3: 131,
          hat_18_4: 131,
          hat_18_5: 131,
          hat_19_0: 150,
          hat_19_1: 150,
          hat_19_2: 150,
          hat_19_3: 150,
          hat_19_4: 150,
          hat_1_0: 133,
          hat_1_1: 133,
          hat_1_2: 133,
          hat_1_3: 133,
          hat_1_4: 133,
          hat_1_5: 133,
          hat_1_6: 133,
          hat_20_0: 132,
          hat_20_1: 132,
          hat_20_2: 132,
          hat_20_3: 132,
          hat_20_4: 132,
          hat_20_5: 132,
          hat_22_0: 139,
          hat_22_1: 139,
          hat_22_2: 139,
          hat_22_3: 139,
          hat_22_4: 139,
          hat_22_5: 139,
          hat_22_6: 139,
          hat_22_7: 139,
          hat_23_0: 160,
          hat_24_0: 136,
          hat_24_1: 136,
          hat_24_2: 136,
          hat_25_0: 136,
          hat_25_1: 136,
          hat_25_2: 136,
          hat_26_0: 147,
          hat_27_0: 199,
          hat_27_1: 199,
          hat_27_2: 199,
          hat_27_3: 199,
          hat_27_4: 199,
          hat_28_0: 161,
          hat_28_1: 161,
          hat_28_2: 161,
          hat_29_0: 161,
          hat_29_1: 161,
          hat_29_2: 161,
          hat_29_3: 161,
          hat_2_0: 134,
          hat_2_1: 134,
          hat_2_2: 134,
          hat_2_3: 134,
          hat_2_4: 134,
          hat_2_5: 134,
          hat_2_6: 134,
          hat_30_0: 172,
          hat_30_1: 172,
          hat_30_2: 172,
          hat_31: 142,
          hat_32: 154,
          hat_33: 154,
          hat_34: 153,
          hat_35: 151,
          hat_36: 170,
          hat_37: 151,
          hat_38: 168,
          hat_39: 172,
          hat_40: 141,
          hat_41: 144,
          hat_42: 162
        },
        head: {
          head_10_0: 139,
          head_10_1: 139,
          head_10_2: 139,
          head_10_3: 139,
          head_10_4: 139,
          head_10_5: 139,
          head_10_6: 139,
          head_11_0: 156,
          head_11_1: 156,
          head_11_2: 156,
          head_11_3: 156,
          head_11_4: 156,
          head_11_5: 156,
          head_11_6: 156,
          head_14_0: 141,
          head_14_1: 141,
          head_14_2: 141,
          head_14_3: 141,
          head_14_4: 141,
          head_14_5: 141,
          head_15_0: 137,
          head_15_1: 137,
          head_15_2: 137,
          head_15_3: 137,
          head_15_4: 137,
          head_15_5: 137,
          head_21_0: 131,
          head_21_1: 131,
          head_21_2: 131,
          head_21_3: 131,
          head_21_4: 131,
          head_26: 137
        },
        back: {
          back_11: 135
        }
      }
  },
  43621: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => fx,
      e: () => Tx,
      f: () => cx,
      h: () => hx
    });
    var Kx = Hx(142),
      rx = Hx(3058),
      vx = Hx(43624);
    const Bx = {
        hat: {
          hat_0_0: 132,
          hat_0_1: 132,
          hat_0_2: 132,
          hat_0_3: 132,
          hat_0_4: 132,
          hat_0_5: 132,
          hat_0_6: 132,
          hat_13_0: 147,
          hat_13_1: 147,
          hat_13_2: 147,
          hat_13_3: 147,
          hat_13_4: 147,
          hat_13_5: 147,
          hat_13_6: 147,
          hat_14_0: 170,
          hat_14_1: 170,
          hat_14_2: 170,
          hat_14_3: 170,
          hat_14_4: 170,
          hat_14_5: 170,
          hat_14_6: 170,
          hat_15_0: 135,
          hat_15_1: 135,
          hat_15_2: 135,
          hat_15_3: 135,
          hat_15_4: 135,
          hat_15_5: 135,
          hat_15_6: 135,
          hat_17_0: 148,
          hat_17_1: 148,
          hat_17_2: 148,
          hat_17_3: 148,
          hat_17_4: 148,
          hat_18_0: 131,
          hat_18_1: 131,
          hat_18_2: 131,
          hat_18_3: 131,
          hat_18_4: 131,
          hat_18_5: 131,
          hat_1_0: 133,
          hat_1_1: 133,
          hat_1_2: 133,
          hat_1_3: 133,
          hat_1_4: 133,
          hat_1_5: 133,
          hat_1_6: 133,
          hat_20_0: 132,
          hat_20_1: 132,
          hat_20_2: 132,
          hat_20_3: 132,
          hat_20_4: 132,
          hat_20_5: 132,
          hat_22_0: 138,
          hat_22_1: 138,
          hat_22_2: 138,
          hat_22_3: 138,
          hat_22_4: 138,
          hat_22_5: 138,
          hat_22_6: 138,
          hat_22_7: 138,
          hat_24_0: 136,
          hat_24_1: 136,
          hat_24_2: 136,
          hat_25_0: 136,
          hat_25_1: 136,
          hat_25_2: 136,
          hat_26_0: 140,
          hat_27_0: 183,
          hat_27_1: 183,
          hat_27_2: 183,
          hat_27_3: 183,
          hat_27_4: 183,
          hat_28_0: 161,
          hat_28_1: 161,
          hat_28_2: 161,
          hat_29_0: 155,
          hat_29_1: 155,
          hat_29_2: 155,
          hat_29_3: 155,
          hat_2_0: 133,
          hat_2_1: 133,
          hat_2_2: 133,
          hat_2_3: 133,
          hat_2_4: 133,
          hat_2_5: 133,
          hat_2_6: 133,
          hat_30_0: 172,
          hat_30_1: 172,
          hat_30_2: 172,
          hat_31: 132,
          hat_32: 142,
          hat_33: 147,
          hat_34: 135,
          hat_35: 151,
          hat_36: 170,
          hat_37: 150,
          hat_38: 168,
          hat_39: 164,
          hat_41: 144,
          hat_42: 162
        },
        head: {
          head_11_0: 140,
          head_11_1: 140,
          head_11_2: 140,
          head_11_3: 140,
          head_11_4: 140,
          head_11_5: 140,
          head_11_6: 140,
          head_15_0: 137,
          head_15_1: 137,
          head_15_2: 137,
          head_15_3: 137,
          head_15_4: 137,
          head_15_5: 137,
          head_21_0: 131,
          head_21_1: 131,
          head_21_2: 131,
          head_21_3: 131,
          head_21_4: 131
        }
      },
      ox = ["hat", "head"];
    class fx {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        this.random = xx, this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          moving: !1,
          clip: void 0
        }, this.KY = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
      }
      step(xx) {
        var Ex;
        const {
          feet: Hx,
          heading: Kx,
          tuning: rx
        } = xx, vx = Math.min(Math.max(xx.dt, 0), .1), {
          pose: Bx,
          KY: ox,
          target: fx
        } = this;
        if (this.started && vx > 0) {
          const xx = Math.hypot(Hx[0] - this.lastFeet[0], Hx[1] - this.lastFeet[1], Hx[2] - this.lastFeet[2]);
          this.speed += (xx / vx - this.speed) * Math.min(vx / .15, 1)
        }
        this.lastFeet[0] = Hx[0], this.lastFeet[1] = Hx[1], this.lastFeet[2] = Hx[2];
        const Tx = this.speed > .3;
        this.stillS = Tx ? 0 : this.stillS + vx;
        const px = this.stillS >= .6 && !this.tricking(rx) ? "perched" : "flying";
        "flying" === px && "perched" === Bx.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += vx, this.stepTrick(rx, "flying" === px && Tx && this.sinceTakeOffS >= .4, vx), Bx.mode = px, Bx.moving = Tx;
        const Px = Math.sin(Kx),
          Zx = Math.cos(Kx);
        "perched" === px ? (hx(fx, Hx, rx.perchOffset, Px, Zx), fx[1] += xx.headTopY - Hx[1]) : (hx(fx, Hx, rx.followOffset, Px, Zx), fx[1] += cx(rx, xx.timeS));
        const {
          pos: jx
        } = Bx, Yx = Math.hypot(fx[0] - jx[0], fx[1] - jx[1], fx[2] - jx[2]);
        if (!this.started || Yx > 8 || "perched" === px && (this.perchLocked || Yx < .05)) this.perchLocked = this.started && "perched" === px, jx[0] = fx[0], jx[1] = fx[1], jx[2] = fx[2], ox[0] = ox[1] = ox[2] = 0;
        else {
          const xx = rx.followStiffness;
          for (let Ex = 0; Ex < 3; Ex++) ox[Ex] += (xx * xx * (fx[Ex] - jx[Ex]) - 2 * xx * ox[Ex]) * vx, jx[Ex] += ox[Ex] * vx
        }
        const Sx = Kx + rx.yawOffset;
        var dx;
        return this.started ? Bx.yaw += ((dx = Sx - Bx.yaw) - 2 * Math.PI * Math.round(dx / (2 * Math.PI))) * Math.min(8 * vx, 1) : Bx.yaw = Sx, this.started = !0, Bx.seated = "perched" === px && this.perchLocked, Bx.clip = null === (Ex = rx.clips) || void 0 === Ex ? void 0 : Ex[this.Xr(px, rx)], Bx
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN, this.pose.mode = "flying", this.pose.seated = !1, this.pose.moving = !1
      }
      tricking(xx) {
        return void 0 !== xx.trick && this.trickS < xx.trick.lengthS
      }
      stepTrick(xx, Ex, Hx) {
        var Kx;
        this.trickS += Hx;
        const {
          trick: rx
        } = xx;
        rx && void 0 !== (null === (Kx = xx.clips) || void 0 === Kx ? void 0 : Kx.trick) && Ex && (Number.isNaN(this.untilTrickS) && (this.untilTrickS = this.trickGap(rx)), this.untilTrickS -= Hx, this.untilTrickS <= 0 && !this.tricking(xx) && (this.trickS = 0, this.untilTrickS = this.trickGap(rx)))
      }
      trickGap(xx) {
        let {
          minGapS: Ex,
          maxGapS: Hx
        } = xx;
        return Ex + (Hx - Ex) * this.random()
      }
      Xr(xx, Ex) {
        return "perched" === xx ? this.perchLocked ? "perch" : "land" : this.tricking(Ex) ? "trick" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function cx(xx, Ex) {
      return xx.bobAmplitude * Math.sin(2 * Math.PI * xx.bobHz * Ex)
    }

    function Tx(xx, Ex) {
      let Hx = vx.g;
      for (const vx of ox) {
        const ox = xx[vx];
        if (void 0 === ox) continue;
        const fx = (0, Kx.b)(Bx[vx], ox);
        void 0 !== fx && fx > Hx && !px((0, Kx.b)(rx.e[vx], ox), Ex) && (Hx = fx)
      }
      return (Hx - vx.g) / 64
    }

    function px(xx, Ex) {
      var Hx;
      const Kx = null !== (Hx = null === xx || void 0 === xx ? void 0 : xx.attachments) && void 0 !== Hx ? Hx : [];
      return Kx.length > 0 && Kx.every((xx => {
        var Hx, Kx;
        return null !== (Hx = null === (Kx = xx.hideOnArmourPartsEquip) || void 0 === Kx ? void 0 : Kx.some(Ex)) && void 0 !== Hx && Hx
      }))
    }

    function hx(xx, Ex, Hx, Kx, rx) {
      const [vx, Bx, ox] = Hx;
      xx[0] = Ex[0] + vx * rx + ox * Kx, xx[1] = Ex[1] + Bx, xx[2] = Ex[2] - vx * Kx + ox * rx
    }
  },
  42439: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => rx,
      f: () => Bx
    });
    var Kx = Hx(7195);
    const rx = "particle-",
      vx = new Set(Kx.e);

    function Bx(xx) {
      return vx.has(xx)
    }
  },
  11554: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Bx,
      g: () => fx,
      i: () => ox
    });
    Hx(30);
    var Kx = Hx(2433),
      rx = Hx(1729),
      vx = Hx(1722);
    const Bx = xx => {
        var Ex, Hx;
        return (0, vx.k)() && null !== (Ex = null === (Hx = (0, rx.g)()) || void 0 === Hx ? void 0 : Hx.getGlyphForNoaAction(xx)) && void 0 !== Ex ? Ex : null
      },
      ox = "controllerGlyph:",
      fx = xx => xx.startsWith(ox);
    vx.d, Kx.g, Kx.d
  },
  43617: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      openCharacterPreview: () => FE
    });
    var Kx = Hx(42694),
      rx = Hx(3130),
      vx = Hx(720),
      Bx = Hx(40402),
      ox = Hx(3066),
      fx = Hx(40411),
      cx = Hx(41346),
      Tx = Hx(41626),
      px = Hx(42637),
      hx = Hx(41945),
      Px = Hx(41821),
      Zx = Hx(41937),
      jx = Hx(41837),
      Yx = Hx(43578),
      Sx = Hx(42656),
      dx = Hx(43544),
      Gx = Hx(42647),
      ux = Hx(42783);
    Hx(5257), Hx(5262);
    new Set;
    Hx(25), Hx(6353), Hx(5400);
    Hx(127), Hx(113), Hx(42), Hx(971), Hx(776);

    function ax() {
      return Promise.all([Hx.e(306), Hx.e(367), Hx.e(0)]).then((() => Hx(64045)))
    }
    var Rx = Hx(42793),
      tx = Hx(43621),
      Ax = Hx(43633),
      bx = Hx(43091);
    var Qx = Hx(5607),
      nx = Hx(42983);
    const wx = [0, 1, 0];
    class Dx {
      constructor(xx) {
        this.node = xx, this.nodesByName = new Map, this.rests = new Map, this.clips = new Map;
        for (const Ex of xx.getChildTransformNodes()) this.nodesByName.set(Ex.name, Ex), this.rests.set(Ex.name, (0, nx.h)(Ex))
      }
      play(xx, Ex) {
        const Hx = this.clip(xx);
        Hx && (Hx.pose.pose(Ex), (0, nx.q)(Hx.pose, Hx.nodes))
      }
      clip(xx) {
        let Ex = this.clips.get(xx);
        if (void 0 === Ex) {
          const Hx = (0, nx.l)(xx, (xx => {
            var Ex;
            return null !== (Ex = this.rests.get(xx)) && void 0 !== Ex ? Ex : null
          }));
          Ex = Hx && {
            pose: Hx,
            nodes: Hx.boneNames.map((xx => this.nodesByName.get(xx)))
          }, this.clips.set(xx, Ex)
        }
        return Ex
      }
    }

    function Fx(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return new hx.l(xx[0] * Ex, xx[1] * Ex, xx[2] * Ex)
    }
    class Xx {
      constructor(xx, Ex) {
        this.xx = xx, this.scale = Ex, this.petNodes = new Map, this.particleTextures = new Map, this.petName = "pet_none", this.shownPet = null, this.petIsolated = !1, this.auraSeq = 0, this.aura = null, this.auraName = "aura_none", this.auraTuning = null, this.auraDrawn = Promise.resolve()
      }
      async setPet(xx) {
        var Ex;
        this.petName = xx, null === (Ex = this.shownPet) || void 0 === Ex || Ex.node.JQ(!1), this.shownPet = null;
        const Hx = (0, Rx.c)(xx);
        if (!Hx) return;
        let Kx;
        try {
          Kx = await this.petNode(Hx.model)
        } catch {
          return
        }
        this.petName === xx && (Kx.node.JQ(!0), this.shownPet = Kx)
      }
      setAura(xx) {
        const Ex = (0, Rx.b)(xx);
        return xx === this.auraName && Ex === this.auraTuning || (this.auraName = xx, this.auraTuning = Ex, this.auraDrawn = this.showAura(xx, Ex)), this.auraDrawn
      }
      async showAura(xx, Ex) {
        var Hx, Kx, rx;
        const vx = ++this.auraSeq;
        if (null === (Hx = this.aura) || void 0 === Hx || Hx.dispose(!1), this.aura = null, !Ex) return;
        const Bx = await async function() {
          return (await ax()).createSceneParticleSystem
        }().catch((Ex => (console.error(`Couldn't load the preview's particles for ${xx}:`, Ex), null)));
        if (!Bx || vx !== this.auraSeq) return;
        const {
          scale: ox
        } = this, {
          opts: fx,
          half: cx
        } = (0, Ax.d)(Ex), Tx = Bx(this.xx, `aura|${xx}`, fx.capacity), px = this.particleTexture(Ex.particles.texture);
        Tx.texture = px,
          function(xx, Ex) {
            var Hx;
            xx.blendMode = Ex.blendMode, xx.minLifeTime = Ex.minLifeTime, xx.maxLifeTime = Ex.maxLifeTime, xx.minSize = Ex.minSize, xx.maxSize = Ex.maxSize, xx.minEmitPower = Ex.minEmitPower, xx.maxEmitPower = Ex.maxEmitPower;
            const Kx = null !== (Hx = Ex.gravity) && void 0 !== Hx ? Hx : [0, 0, 0];
            xx.gravity = new hx.l(Kx[0], Kx[1], Kx[2]);
            for (const rx of Ex.colorGradients) xx.addColorGradient(rx.timeFraction, (0, bx.f)(rx.minColor), rx.maxColor ? (0, bx.f)(rx.maxColor) : void 0)
          }(Tx, {
            ...fx,
            minSize: fx.minSize * ox,
            maxSize: fx.maxSize * ox,
            minEmitPower: fx.minEmitPower * ox,
            maxEmitPower: fx.maxEmitPower * ox,
            gravity: fx.gravity && [fx.gravity[0] * ox, fx.gravity[1] * ox, fx.gravity[2] * ox]
          }), Tx.emitRate = fx.emitRate, Tx.createBoxEmitter(Fx(null !== (Kx = fx.dir1) && void 0 !== Kx ? Kx : wx), Fx(null !== (rx = fx.dir2) && void 0 !== rx ? rx : wx), Fx(cx, -ox), Fx(cx, ox));
        const [Px, Zx, jx] = Ex.offset;
        Tx.emitter = new hx.l(Px * ox, (Zx - 1) * ox, jx * ox), Tx.start(), this.aura = Tx;
        const Yx = px.mirror;
        Yx.isReady() || Yx.loadingError || await new Promise((Ex => {
          Yx.onLoadObservable.addOnce((() => {
            Ex()
          })), Yx.getInternalTexture().onErrorObservable.addOnce((Hx => {
            let {
              message: Kx
            } = Hx;
            console.error(`Preview aura ${xx}'s texture failed to load: ${Kx}`), Ex()
          }))
        }))
      }
      writePose(xx) {
        var Ex;
        if (!this.shownPet) return;
        const Hx = (0, Rx.c)(this.petName),
          {
            scale: Kx
          } = this;
        if (this.petIsolated) return void this.writeIsolatedPose(this.shownPet, Hx);
        const [rx, vx, Bx] = Hx.followOffset, {
          node: ox
        } = this.shownPet;
        ox.position.set(rx * Kx, (vx + (0, tx.f)(Hx, xx) - 1) * Kx, Bx * Kx), ox.rotation.y = Hx.yawOffset, ox.mp.mC(Hx.scale * Kx), null !== (Ex = Hx.clips) && void 0 !== Ex && Ex.fly && this.shownPet.play(Hx.clips.fly, xx)
      }
      isolatePet() {
        this.petIsolated = !0
      }
      writeIsolatedPose(xx, Ex) {
        var Hx, Kx, rx;
        const {
          node: vx
        } = xx;
        vx.position.mC(0), vx.rotation.y = Ex.yawOffset, vx.mp.mC(1);
        const Bx = null !== (Hx = null === (Kx = Ex.clips) || void 0 === Kx ? void 0 : Kx.perch) && void 0 !== Hx ? Hx : null === (rx = Ex.clips) || void 0 === rx ? void 0 : rx.fly;
        Bx && xx.play(Bx, 0);
        const {
          min: ox,
          max: fx
        } = vx.getHierarchyBoundingVectors(!0), cx = 2 * this.scale / (fx.y - ox.y);
        vx.mp.mC(cx), vx.position.set(-(ox.x + fx.x) / 2 * cx, -(ox.y + fx.y) / 2 * cx, -(ox.z + fx.z) / 2 * cx)
      }
      petNode(xx) {
        let Ex = this.petNodes.get(xx);
        return Ex || (Ex = (0, dx.g)(this.xx, xx, void 0, {
          keepTransforms: !0,
          backFaceCulling: !0
        }).then((Ex => {
          const Hx = new Gx.e(`pet|${xx}`, this.xx);
          Hx.JQ(!1);
          for (const xx of Ex.rootNodes) xx.parent = Hx, (0, dx.n)(xx, !0);
          return new Dx(Hx)
        }), (Ex => {
          throw this.petNodes.delete(xx), console.error(`Failed to load preview pet ${xx}:`, Ex), Ex
        })), this.petNodes.set(xx, Ex)), Ex
      }
      particleTexture(xx) {
        let Ex = this.particleTextures.get(xx);
        return Ex || (Ex = (0, ux.k)(this.xx, (0, Qx.g)(xx)), this.particleTextures.set(xx, Ex)), Ex
      }
    }
    var qx = Hx(41949),
      gx = Hx(41955),
      Vx = Hx(41962);

    function Ix(xx) {
      const Ex = [],
        Hx = [],
        Kx = [],
        rx = [],
        vx = void 0 !== xx.width ? xx.width : void 0 !== xx.size ? xx.size : 1,
        Bx = void 0 !== xx.height ? xx.height : void 0 !== xx.size ? xx.size : 1,
        ox = 0 === xx.sideOrientation ? 0 : xx.sideOrientation || gx.e.DEFAULTSIDE,
        fx = vx / 2,
        cx = Bx / 2;
      Hx.push(-fx, -cx, 0), Kx.push(0, 0, -1), rx.push(0, Vx.d ? 1 : 0), Hx.push(fx, -cx, 0), Kx.push(0, 0, -1), rx.push(1, Vx.d ? 1 : 0), Hx.push(fx, cx, 0), Kx.push(0, 0, -1), rx.push(1, Vx.d ? 0 : 1), Hx.push(-fx, cx, 0), Kx.push(0, 0, -1), rx.push(0, Vx.d ? 0 : 1), Ex.push(0), Ex.push(1), Ex.push(2), Ex.push(0), Ex.push(2), Ex.push(3), gx.e._ComputeSides(ox, Hx, Ex, Kx, rx, xx.frontUVs, xx.backUVs);
      const Tx = new gx.e;
      return Tx.indices = Ex, Tx.positions = Hx, Tx.normals = Kx, Tx.uvs = rx, Tx
    }

    function lx(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const Kx = new qx.e(xx, Hx);
      Ex.sideOrientation = qx.e._GetDefaultSideOrientation(Ex.sideOrientation), Kx._originalBuilderSideOrientation = Ex.sideOrientation;
      return Ix(Ex).applyToMesh(Kx, Ex.updatable), Ex.sourcePlane && (Kx.translate(Ex.sourcePlane.normal, -Ex.sourcePlane.d), Kx.setDirection(Ex.sourcePlane.normal.scale(-1))), Kx
    }
    let yx = !1;
    yx || (yx = !0, gx.e.CreatePlane = Ix, qx.e.CreatePlane = (xx, Ex, Hx, Kx, rx) => lx(xx, {
      size: Ex,
      width: Ex,
      height: Ex,
      sideOrientation: rx,
      updatable: Kx
    }, Hx));
    var Ux = Hx(43612),
      kx = Hx(43603),
      Mx = Hx(39819),
      Jx = Hx(39830),
      ex = Hx(39893);
    Hx(1391), Hx(1435), Hx(2591), Hx(1711), Hx(480);
    new WeakMap;
    Hx(43221), Hx(43614);
    Hx(42756), Hx(1452), Hx(2440), Hx(5616), Hx(2407), Hx(11554);
    Hx(42439);
    Hx(39826), Hx(39834);
    Object.create(null), Object.create(null);
    const mx = .2 / 64;
    class Lx {
      constructor(xx, Ex) {
        this.scale = Ex, this.plane = void 0, this.canvas = document.createElement("canvas"), this.texture = void 0, this.widthPx = 0, this.heightPx = 0, this.shown = null, this.stopRedrawing = null, this.texture = new Ux.d("previewNametag", this.canvas, xx, !1, Yx.e.BILINEAR_SAMPLINGMODE), this.texture.hasAlpha = !0, this.texture.update(), this.texture.isBlocking = !1;
        const Hx = new jx.e("previewNametag", xx);
        Hx.diffuseTexture = this.texture, Hx.useAlphaFromDiffuseTexture = !0, Hx.emissiveColor = Zx.e.White(), Hx.disableLighting = !0, this.plane = lx("previewNametag", {
          size: 1
        }, xx), this.plane.material = Hx, this.plane.billboardMode = kx.e.BILLBOARDMODE_ALL, this.plane.renderingGroupId = 1, this.plane.KJ = !1, this.plane.JQ(!1)
      }
      set(xx) {
        var Ex;
        if (xx !== this.shown) {
          if (this.shown = xx, null === (Ex = this.stopRedrawing) || void 0 === Ex || Ex.call(this), this.stopRedrawing = null, null === xx || void 0 === xx || !xx.name) return this.heightPx = 0, void this.plane.JQ(!1);
          ex.j.untilLoadedFor(xx.name).then((() => {
            this.shown === xx && (this.draw(xx), this.stopRedrawing = (0, ex.h)((() => {
              this.draw(xx)
            })))
          }))
        }
      }
      update(xx, Ex) {
        if (0 === this.heightPx) return;
        const Hx = -this.scale,
          Kx = 2.2 + Ex,
          rx = Kx * this.scale + Hx,
          vx = xx.position,
          Bx = Math.hypot(vx.x, vx.y - rx, vx.z) / this.scale,
          ox = 2 * Bx * Math.tan(xx.fov / 2) * xx.bS().getAspectRatio(xx),
          fx = Math.min(function(xx) {
            let Ex = 0;
            return xx > 5 && (Ex = .12 * Math.min(xx - 5, 15), xx > 20 && (Ex += .01 * (xx - 20))), 1.4 + Ex
          }(Bx), .9 * ox / (mx * this.widthPx)),
          cx = fx * mx * this.heightPx;
        this.plane.position.set(0, Hx + (Kx + .5 * cx - .05) * this.scale, 0);
        const Tx = fx * mx * this.scale;
        this.plane.mp.set(Tx * this.widthPx, Tx * this.heightPx, 1)
      }
      draw(xx) {
        const Ex = (0, Mx.d)(this.canvas),
          Hx = (0, Jx.d)({
            name: xx.name,
            ranks: xx.ranks,
            colour: xx.nameColour,
            mesh: !0
          }, Ex, ex.t);
        if (null === Hx) return this.heightPx = 0, void this.plane.JQ(!1);
        this.texture.scaleTo(Math.ceil(2 * Hx.width), Math.ceil(2 * Hx.height)), Ex.scale(2, 2), Hx.draw(Ex), this.texture.update(), this.widthPx = Hx.width, this.heightPx = Hx.height, this.plane.JQ(!0)
      }
    }
    var Ox = Hx(142),
      Wx = Hx(43624);
    const ix = 2.2 - .05;
    class zx {
      constructor(xx, Ex, Hx) {
        this.camera = xx, this.scale = Ex, this.pitch = Hx, this.worn = new Map, this.fits = !1, this.nametagRise = 0, this.applied = 0
      }
      get rise() {
        return this.nametagRise
      }
      wear(xx, Ex) {
        this.worn.set(xx, Ex), this.raise()
      }
      setFits(xx) {
        this.fits = xx, this.raise()
      }
      orbit(xx) {
        this.raiseTo(0), xx(), this.raise()
      }
      raise() {
        let xx = 0;
        for (const [Hx, Kx] of this.worn) {
          var Ex;
          xx = Math.max(xx, null !== (Ex = (0, Ox.b)(Wx.c[Hx], Kx)) && void 0 !== Ex ? Ex : 0)
        }
        this.nametagRise = this.fits ? Math.max(0, xx / 64 + .1 - ix) : 0, this.raiseTo(this.nametagRise * this.scale)
      }
      raiseTo(xx) {
        const {
          fov: Ex
        } = this.camera, Hx = this.pitch, Kx = xx => Math.cos(Hx) + Math.sin(Hx) * Math.tan(Hx - Math.PI / 2 + xx), rx = (xx - this.applied) / (Kx(Ex / 2) - Kx(-Ex / 2));
        this.camera.radius += rx, this.camera.target.y -= rx * Kx(-Ex / 2), this.applied = xx
      }
    }
    var Nx = Hx(43528);
    const Cx = (sx = 4, xE = Nx.p, sx / (8 * xE));
    var sx, xE;
    class EE {
      constructor(xx, Ex) {
        this.animator = xx, this.attachments = Ex, this.walk = null, this.cycle = 0, this.shown = !1
      }
      set(xx) {
        xx !== this.walk && (this.release(), this.walk = xx, this.cycle = 0)
      }
      write(xx) {
        const {
          walk: Ex,
          animator: Hx
        } = this;
        null !== Ex && (Hx.isAnimationPlaying(fx.e.Emote) ? this.release() : (this.cycle = (this.cycle + xx * Cx) % 1, Ex.bodyPose(Hx).apply(Hx, Ex.clipTime(this.cycle), 1, !0), this.attachments.writeWalk(Ex, this.cycle, 1), this.shown = !0))
      }
      release() {
        null !== this.walk && this.shown && (this.walk.bodyPose(this.animator).release(this.animator, !0), this.attachments.writeWalk(this.walk, 0, 0), this.shown = !1)
      }
    }
    var HE = Hx(43113),
      KE = Hx(43541),
      rE = (Hx(43548), Hx(41986), Hx(43551), Hx(37567)),
      vE = Hx(39775),
      BE = Hx(43640);
    let oE, fE, cE, TE, pE, hE, PE, ZE, jE, YE, SE, dE, GE, uE;
    const aE = 8.33,
      RE = document.createElement("canvas");
    async function tE() {
      await new Promise((xx => {
        setTimeout((() => {
          xx()
        }), 100)
      }))
    }
    RE.classList.add("CharCustomisationPreviewCanvas");
    const AE = {};

    function bE(xx, Ex) {
      if (!TE) return;
      const Bx = (0, rx.e)();
      if (Bx.xI(!1), Kx.c.Player.meshApi.updatePlayerCosmetic(Bx.gM, PE, xx, Ex, !0), dE.wear(xx, Ex), "cape" === xx)
        if (Ex === vx.f) pE.JQ(!1);
        else {
          pE.JQ(!0);
          pE.material.diffuseTexture = new Yx.e(Hx(43649)(`./cape_${Ex}.png`), pE.r_(), {
            invertY: !1,
            samplingMode: Yx.e.NEAREST_NEAREST_MIPLINEAR
          })
        }
      "walk" !== xx ? "pet" === xx ? AE.pet = YE.setPet(Ex) : "aura" === xx ? AE.aura = YE.setAura(Ex) : AE[xx] = jE.update(xx, Ex) : uE.set((0, HE.e)(Ex))
    }

    function QE(xx, Ex) {
      const [Hx, Kx] = (0, vE.f)(xx, Ex, window.devicePixelRatio);
      oE.setSize(Math.max(Hx, Math.floor(xx)), Math.max(Kx, Math.floor(Ex)))
    }
    let nE = 0;
    class wE {
      constructor(xx, Ex) {
        var Hx;
        this.framing = Ex, this.ready = GE, this.dev = {
          canvas: () => RE,
          captureFrame: xx => (0, BE.d)((() => this.closed ? null : RE), (xx => {
            const Ex = cE.onAfterRenderObservable.addOnce(xx);
            return () => {
              cE.onAfterRenderObservable.remove(Ex)
            }
          }), xx),
          isolateHead(xx) {
            const Ex = hE.getNodeNames(PE);
            for (let Hx = 0; Hx < Ex.length; Hx++) "HeadMesh" !== Ex[Hx] && "__root__" !== Ex[Hx] && "TorsoNode" !== Ex[Hx] && hE.setNodeEnabled(PE, Hx, !1);
            if (xx) {
              const xx = hE.getNamedNode(PE, "HeadMesh");
              hE.setNodeDisableColorWrite(PE, xx, !0, (xx => {
                const Ex = new jx.e(`${xx.name}_depthOnly`, xx.r_());
                return Ex.disableColorWrite = !0, Ex
              }))
            }
            hE.setPosition(PE, 0, -12, 0), SE.set(null), bE("pet", "pet_none"), bE("aura", "aura_none"), bE("walk", "walk_none")
          },
          fitOutfit: xx => {
            dE.setFits(xx && "player" === this.framing)
          },
          isolatePet() {
            const xx = hE.getNodeNames(PE).length;
            for (let Ex = 0; Ex < xx; Ex++) hE.setNodeEnabled(PE, Ex, !1);
            pE.JQ(!1), bE("aura", "aura_none"), SE.set(null), YE.isolatePet()
          }
        }, this.closed = !1, this.resetCamera(), null === (Hx = SE) || void 0 === Hx || Hx.set(null);
        const Kx = xx.getBoundingClientRect();
        QE(Kx.width, Kx.height), nE++, oE.stopRenderLoop(), oE.runRenderLoop((() => {
          var xx, Ex, Hx, Kx, rx;
          const vx = oE.getDeltaTime();
          null === (xx = uE) || void 0 === xx || xx.write(vx), null === (Ex = ZE) || void 0 === Ex || Ex.render(vx);
          const Bx = performance.now() / 1e3;
          null === (Hx = jE) || void 0 === Hx || Hx.writePoses(Bx), null === (Kx = YE) || void 0 === Kx || Kx.writePose(Bx), null === (rx = SE) || void 0 === rx || rx.update(fE, dE.rise), cE.render()
        }))
      }
      isReady() {
        return !!TE
      }
      setCosmetic(xx, Ex) {
        bE(xx, Ex)
      }
      setArmour(xx) {}
      setParked(xx) {}
      setStill(xx) {}
      setNametag(xx) {
        var Ex;
        null === (Ex = SE) || void 0 === Ex || Ex.set(xx)
      }
      playEmote(xx) {
        if (!ZE) return;
        if (!xx) return void ZE.stopAnimation(fx.e.Emote);
        const Ex = (0, Bx.f)((0, ox.i)(xx).animation);
        ZE.startAnimation(Ex, fx.e.Emote, 0, ox.d)
      }
      async untilDrawn(xx) {
        if (await tE(), "cape" === xx && pE) {
          const xx = pE.material,
            Ex = null === xx || void 0 === xx ? void 0 : xx.diffuseTexture;
          Ex && !Ex.isReady() && (await new Promise((xx => {
            Ex.onLoadObservable.addOnce((() => {
              xx()
            }))
          })), await tE())
        }
        AE[xx] && (await AE[xx], await tE()), await cE.whenReadyAsync(), await new Promise((xx => {
          cE.onAfterRenderObservable.addOnce((() => {
            xx()
          }))
        }))
      }
      setOrbit(xx) {
        DE(xx)
      }
      resetCamera() {
        fE.inertialAlphaOffset = 0, fE.inertialBetaOffset = 0, fE.inertialRadiusOffset = 0, dE.setFits("player" === this.framing), DE(rE.c[this.framing])
      }
      resize(xx, Ex) {
        QE(xx, Ex)
      }
      close() {
        var xx;
        this.closed || (this.closed = !0, nE--, 0 === nE && (oE.stopRenderLoop(), null === (xx = SE) || void 0 === xx || xx.set(null)))
      }
    }

    function DE(xx) {
      let {
        yaw: Ex,
        pitch: Hx,
        radius: Kx,
        target: rx
      } = xx;
      dE.orbit((() => {
        fE.alpha = Ex, fE.beta = Hx, Kx && (fE.radius = Kx), rx && fE.target.set(rx[0], rx[1], rx[2])
      }))
    }

    function FE(xx, Ex) {
      return xx.appendChild(RE), oE || function() {
        oE = new cx.d(RE, !0, {
          preserveDrawingBuffer: !0
        });
        const xx = (0, rx.e)();
        oE.uC = xx.Op.engine.uC, cE = new Tx.c(oE), cE.clearColor = new Zx.h(0, 0, 0, 0), cE.ambientColor = new Zx.e(1, 1, 1), fE = new px.e("sh", 0, 0, 1, hx.l.Zero(), cE), fE.attachControl(RE, !0), fE.panningSensibility = 0, dE = new zx(fE, aE, rE.c.player.pitch), GE = (0, Kx.l)("Player", cE, !0).then((Ex => {
          TE = Ex.meshApi, pE = Ex.capeMesh, hE = xx.Op.YC, PE = (0, Kx.f)("Player", aE, !0, !0), hE.setPosition(PE, 0, -aE, 0);
          const Hx = hE.getNamedNode(PE, "BodyMesh");
          hE.attachTransformNode(pE, PE, Hx), hE.set(PE, "aOpacity", 1), hE.P_(PE, "aOpacity", 1), jE = new dx.d(cE, hE, PE), YE = new Xx(cE, aE), SE = new Lx(cE, aE), ZE = new Sx.b, ZE.Oh = xx, ZE.thinInstMgr = hE, ZE.ZC = PE, ZE.nC = hE.HJ(PE, 0), ZE.modelLifeformType = "Player", ZE.nodeNameAliases = (0, KE.d)("Player").nodeNameAliases, uE = new EE(ZE, jE);
          const rx = pE.v_().boundingBox;
          pE.position.y = ((24 - rx.maximum.y + rx.minimum.y) / 2 - 1 / 32) / aE, pE.position.z = -1 / aE, pE.rotationQuaternion = null;
          const vx = Math.PI / 18,
            Bx = rx.maximum.y / aE;
          pE.rotation.x = vx;
          const ox = Math.cos(vx),
            fx = Math.sin(vx);
          pE.position.y += Bx * (1 - ox) + 0 * fx, pE.position.z -= Bx * fx + 0 * (1 - ox);
          const cx = new jx.e("capeMaterial", pE.r_());
          pE.material = cx;
          const Tx = new Zx.e(1, 1, 1);
          cx.diffuseColor = new Zx.e, cx.specularColor = new Zx.e, cx.emissiveColor = new Zx.e, cx.ambientColor = new Zx.e, Tx.scaleToRef(.43, cx.diffuseColor), Tx.scaleToRef(1.75, cx.ambientColor), cx.freeze();
          const px = new Px.b("light", new hx.l(-.1, 1, -.3), cE);
          px.diffuse = new Zx.e(1, 1, 1), px.specular = new Zx.e(1, 1, 1), px.groundColor = new Zx.e(.5, .5, .5)
        }))
      }(), new wE(xx, Ex)
    }
  },
  39819: (xx, Ex, Hx) => {
    function Kx(xx, Ex, Hx) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(xx, Ex).getContext("2d", Hx);
      const Kx = document.createElement("canvas");
      return Kx.width = xx, Kx.height = Ex, Kx.getContext("2d", Hx)
    }

    function rx(xx, Ex) {
      return xx.getContext("2d", Ex)
    }
    Hx.d(Ex, {
      d: () => rx,
      h: () => Kx
    })
  },
  43640: (xx, Ex, Hx) => {
    function Kx(xx, Ex, Hx) {
      return new Promise((Kx => {
        const rx = setTimeout((() => {
            vx(), Kx(null)
          }), Hx),
          vx = Ex((() => {
            clearTimeout(rx);
            const Ex = xx();
            Kx(null === Ex ? null : function(xx) {
              if (0 === xx.width || 0 === xx.height) return null;
              const Ex = document.createElement("canvas");
              Ex.width = xx.width, Ex.height = xx.height;
              const Hx = Ex.getContext("2d");
              return Hx ? (Hx.drawImage(xx, 0, 0), Ex) : null
            }(Ex))
          }))
      }))
    }
    Hx.d(Ex, {
      d: () => Kx
    })
  },
  39775: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => Kx,
      f: () => vx
    });
    const Kx = 4e5,
      rx = 2;

    function vx(xx, Ex, Hx) {
      let [vx, Bx] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [xx, Ex], ox = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Kx, fx = Math.min(Number.isFinite(Hx) && Hx > 0 ? Hx : 1, rx);
      const cx = Math.max(0, vx, xx) * Math.max(0, Bx, Ex) * fx * fx;
      return cx > ox && (fx *= Math.sqrt(ox / cx)), [Math.max(1, Math.floor(Math.max(0, xx) * fx)), Math.max(1, Math.floor(Math.max(0, Ex) * fx))]
    }
  },
  39904: (xx, Ex, Hx) => {
    function Kx() {
      return Hx(39909)
    }

    function rx() {
      return Hx(39915)
    }

    function vx(xx) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(xx)
    }
    Hx.d(Ex, {
      c: () => vx,
      e: () => Kx,
      g: () => rx
    })
  },
  39909: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  39915: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);