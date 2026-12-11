export const id = 37;
export const ids = [37];
export const modules = {
  43457: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => px,
      f: () => Kx,
      j: () => cx,
      k: () => rx,
      o: () => Bx,
      r: () => ox,
      s: () => fx
    });
    const Kx = 1.001,
      rx = .501,
      vx = .025,
      Bx = .75,
      ox = .375,
      fx = 1 - (1 - Bx) / (1 - ox);
    const cx = .08,
      Tx = 4;

    function px() {
      const xx = rx,
        Ex = vx,
        Hx = xx - Ex / 2,
        Kx = (2 * xx - 2 * Ex) / (2 * Tx - 1),
        Bx = [];
      for (const rx of [-Hx, Hx])
        for (const vx of [-Hx, Hx])
          for (let Hx = 0; Hx < Tx; Hx++) {
            const ox = -xx + Ex + Kx * (2 * Hx + .5);
            Bx.push([Kx, Ex, Ex, ox, rx, vx]), Bx.push([Ex, Kx, Ex, rx, ox, vx]), Bx.push([Ex, Ex, Kx, rx, vx, ox])
          }
      for (const rx of [-Hx, Hx])
        for (const xx of [-Hx, Hx])
          for (const Kx of [-Hx, Hx]) Bx.push([Ex, Ex, Ex, rx, xx, Kx]);
      return Bx
    }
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
  42793: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => fx,
      c: () => ox
    });
    var Kx = Hx(142);
    const rx = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let vx = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      Bx = rx;
    new Map, new Map, new Map;

    function ox(xx) {
      var Ex;
      return null !== (Ex = (0, Kx.b)(vx, xx)) && void 0 !== Ex ? Ex : null
    }

    function fx(xx) {
      var Ex;
      return null !== (Ex = (0, Kx.b)(Bx, xx)) && void 0 !== Ex ? Ex : null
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
  7227: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Tx,
      g: () => px
    });
    var Kx = Hx(7234),
      rx = Hx(25);
    const vx = .25,
      Bx = .85,
      ox = .02,
      fx = .01;

    function cx(xx, Ex, Hx, Kx, rx, vx, ox) {
      const {
        waveform: fx,
        pitchHz: cx,
        attackMs: Tx,
        releaseMs: px,
        lowpassHz: hx
      } = Hx, Px = rx + Kx.durationMs / 1e3, Zx = cx * 2 ** (Kx.semitones / 12), jx = xx.createOscillator();
      jx.type = fx, jx.frequency.setValueAtTime(Zx, rx), jx.frequency.exponentialRampToValueAtTime(Zx * 2 ** (Kx.glideSemitones / 12), Px);
      const Yx = rx + Math.min(Tx, Kx.durationMs) / 1e3,
        Sx = xx.createGain();
      Sx.gain.setValueAtTime(0, rx), Sx.gain.linearRampToValueAtTime(vx, Yx), Sx.gain.linearRampToValueAtTime(vx * Bx, Math.max(Yx, Px - px / 1e3)), Sx.gain.linearRampToValueAtTime(0, Px);
      const dx = [jx];
      if (null !== hx) {
        const Ex = xx.createBiquadFilter();
        Ex.type = "lowpass", Ex.frequency.value = hx, dx.push(Ex)
      }
      dx.push(Sx, Ex);
      for (let Bx = 1; Bx < dx.length; Bx++) dx[Bx - 1].connect(dx[Bx]);
      return jx.onended = () => {
        for (const xx of dx.slice(0, -1)) xx.disconnect();
        ox()
      }, jx.start(rx), jx.stop(Px), jx
    }

    function Tx(xx, Ex, Hx, Kx, rx, Bx) {
      if (0 === Kx.length) return Bx(), () => {};
      const Tx = vx * Hx.volume * rx,
        px = xx.createGain();
      px.connect(Ex);
      const hx = xx.currentTime + ox,
        Px = new Set;
      for (const vx of Kx) {
        const Ex = cx(xx, px, Hx, vx, hx + vx.atMs / 1e3, Tx * vx.level, (() => {
          Px.delete(Ex), 0 === Px.size && (px.disconnect(), Bx())
        }));
        Px.add(Ex)
      }
      return () => {
        const Ex = xx.currentTime;
        px.gain.setTargetAtTime(0, Ex, fx);
        for (const xx of Px) try {
          xx.stop(Ex + 5 * fx)
        } catch {}
      }
    }

    function px(xx, Ex) {
      var Hx;
      const vx = Kx.Howler.ctx,
        Bx = Kx.Howler.masterGain;
      if (!vx || !Bx || !rx.d.get("soundOnFromAd")) return () => {};
      const ox = Kx.Howler;
      return null === (Hx = ox._autoResume) || void 0 === Hx || Hx.call(ox), Tx(vx, Bx, xx, Ex, rx.d.get("soundVolume"), (() => {
        var xx;
        null === (xx = ox._autoSuspend) || void 0 === xx || xx.call(ox)
      }))
    }
  },
  64126: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      closeClientGame: () => QE,
      createDefaultClientPlugins: () => bE
    });
    var Kx = Hx(468);

    function rx() {
      let xx;
      return {
        onCreate(Ex) {
          xx = Ex
        },
        altVetoBlocks: ["Iron Chest"],
        onPlayerAttemptAltAction(Ex, Hx, rx, vx, Bx, ox) {
          var fx, cx;
          if ("Iron Chest" !== xx.getMetaInfo(Bx).rootName) return;
          if (!xx.hasEffect(Ex, "Thief")) return;
          const Tx = xx.getBlockData(Hx, rx, vx);
          return xx.getPlayerDbId(Ex) !== (null === Tx || void 0 === Tx || null === (fx = Tx.persisted) || void 0 === fx || null === (cx = fx.shared) || void 0 === cx ? void 0 : cx.ownerDbId) ? (xx.sendMessage(Ex, [{
            str: {
              translationKey: "ironChest:thievesCannotOpen"
            },
            style: {
              color: Kx.A.redUiText
            }
          }]), "preventAction") : void 0
        }
      }
    }
    var vx = Hx(3722),
      Bx = Hx(759);
    const ox = 8.4,
      fx = 1e-4,
      cx = .15,
      Tx = .04,
      px = [.12, .04, .12],
      hx = 26,
      Px = {
        texture: "fishingFishSilhouette",
        mipmaps: !1,
        capacity: 1,
        minLifeTime: fx,
        maxLifeTime: fx,
        minSize: .55,
        maxSize: .55,
        minEmitPower: 0,
        maxEmitPower: 0,
        emitRate: 0,
        colorGradients: [{
          timeFraction: 0,
          minColor: [255, 255, 255, 1]
        }, {
          timeFraction: 1,
          minColor: [0, 0, 0, 1]
        }],
        blendMode: vx.f.Standard
      },
      Zx = {
        texture: "bubble",
        mipmaps: !1,
        capacity: 96,
        minLifeTime: .3,
        maxLifeTime: .65,
        minSize: .08,
        maxSize: .19,
        minEmitPower: .2,
        maxEmitPower: .55,
        emitRate: hx,
        gravity: [0, .3, 0],
        dir1: [-.3, .3, -.3],
        dir2: [.3, .7, .3],
        colorGradients: [{
          timeFraction: 0,
          minColor: [216.75, 242.25, 255, 1]
        }, {
          timeFraction: .4,
          minColor: [216.75, 242.25, 255, .9]
        }, {
          timeFraction: 1,
          minColor: [178.5, 229.5, 255, 0]
        }],
        blendMode: vx.f.Standard
      },
      jx = [0, 0, 0],
      Yx = [0, 0, 0];

    function Sx(xx) {
      const Ex = new Map;
      let Hx = null;

      function Kx(xx) {
        var Ex, Hx;
        null === (Ex = xx.bubbles) || void 0 === Ex || Ex.stop(), null === (Hx = xx.fish) || void 0 === Hx || Hx.stop()
      }

      function rx(Hx) {
        if (!Hx.readDrawnPosition(xx, Yx)) {
          for (const xx of Ex.values()) {
            var Kx;
            null === (Kx = xx.bubbles) || void 0 === Kx || Kx.setEmitRate(0)
          }
          return
        }
        const rx = performance.now();
        for (const [xx, Bx] of Ex) {
          var vx;
          if (null === (vx = Bx.bubbles) || void 0 === vx || vx.setEmitRate(0), !Hx.readDrawnPosition(xx, jx)) continue;
          if (!((jx[0] - Yx[0]) ** 2 + (jx[1] - Yx[1]) ** 2 + (jx[2] - Yx[2]) ** 2 < 900)) continue;
          const Ex = Math.max(0, Bx.biteAt - rx),
            Kx = Bx.approachDurationMs > 0 ? Math.min(1, 1 - Ex / Bx.approachDurationMs) : 1,
            fx = (Bx.approachDurationMs - Ex) / 1e3,
            Sx = Bx.phase + .25 * Math.sin(1.7 * fx + Bx.phase),
            dx = Math.min(Bx.approachDurationMs / 3e3 * 2.8, ox) * (1 - Kx) * (1 + .15 * Math.sin(2.1 * fx + Bx.phase)),
            Gx = Math.min(1, 4 * (1 - Kx)),
            ux = (.45 * Math.sin(4.1 * fx + Bx.phase) + .18 * Math.sin(9.7 * fx + 2 * Bx.phase)) * Gx,
            ax = jx[0] + Math.cos(Sx) * dx - Math.sin(Sx) * ux,
            Rx = Math.ceil(Bx.surfaceY),
            tx = jx[2] + Math.sin(Sx) * dx + Math.cos(Sx) * ux,
            {
              fishAt: Ax,
              bubblesAt: bx
            } = Bx;
          Ax[0] = bx[0] = ax, Ax[1] = Rx + cx, bx[1] = Rx + Tx, Ax[2] = bx[2] = tx, Bx.fish ??= Hx.createParticles(Px, {
            pos: Ax
          }), Bx.fish.moveTo(Ax), Bx.fish.emit(1), Bx.bubbles ??= Hx.createParticles(Zx, {
            pos: bx,
            half: px
          }), Bx.bubbles.moveTo(bx), Bx.bubbles.setEmitRate(hx + 32 * (.5 + .5 * Math.sin(9 * fx + Bx.phase)) ** 4 + 13 * Kx)
        }
      }
      return {
        onCreate(xx) {
          Hx = xx
        },
        onAfterRender() {
          Hx && rx(Hx)
        },
        onClose() {
          for (const xx of Ex.values()) Kx(xx);
          Ex.clear(), Hx = null
        },
        onReceivedMessageFromServer(xx, Hx) {
          if (xx !== Bx.u) return;
          const {
            hookId: rx,
            waiting: vx
          } = Hx;
          if (vx) Ex.has(rx) || Ex.set(rx, {
            bubbles: null,
            fish: null,
            fishAt: [0, 0, 0],
            bubblesAt: [0, 0, 0],
            biteAt: performance.now() + vx.remainingMs,
            approachDurationMs: vx.durationMs,
            surfaceY: vx.surfaceY,
            phase: Math.random() * Math.PI * 2
          });
          else {
            const xx = Ex.get(rx);
            xx && Kx(xx), Ex.delete(rx)
          }
        }
      }
    }
    var dx = Hx(7227),
      Gx = Hx(7210);

    function ux(xx) {
      let Ex, Hx = null,
        Kx = null;
      const rx = () => {
        var xx;
        null === (xx = Kx) || void 0 === xx || xx(), Kx = null
      };
      return {
        onCreate(Kx) {
          Ex = Kx, Hx = Ex.getClientOption(xx, "dialogue")
        },
        onAfterRender() {
          if (!Ex) return;
          const vx = Ex.getClientOption(xx, "dialogue");
          if (vx === Hx) return;
          if (Hx = vx, rx(), !vx || !1 === vx.animateIn) return;
          const {
            plan: Bx,
            synth: ox
          } = (0, Gx.f)(vx);
          ox && (Kx = (0, dx.g)(ox, Bx.blips))
        },
        onClose: rx
      }
    }
    var ax = Hx(64128);
    const Rx = [
        [-.3125, -.25],
        [.3125, -.25],
        [.3125, .25],
        [-.3125, .25]
      ],
      tx = [0, 1 / 3, 1, 1 / 3, 1, 0, 0, 0],
      Ax = [0, 1, 2, 0, 2, 3];

    function bx(xx, Ex, Hx) {
      var Kx;
      let [rx, vx, Bx] = Ex;
      if (xx.hasPackModel("Furnace")) return null;
      const ox = ((null !== (Kx = xx.getMetaInfo(Hx).rot) && void 0 !== Kx ? Kx : 1) - 1) * Math.PI / 2,
        fx = Math.PI + ox,
        cx = Math.cos(fx),
        Tx = Math.sin(fx),
        px = [];
      for (const [Zx, jx] of Rx) px.push(Zx * cx, jx, -Zx * Tx);
      const hx = {
          positions: px,
          indices: Ax,
          uvs: tx
        },
        Px = [rx + .5 + .51 * Math.sin(ox), vx + .375, Bx + .5 + .51 * Math.cos(ox)];
      return xx.createGameMesh(hx, {
        kind: "furnaceFire"
      }, Px)
    }

    function Qx(xx) {
      return Math.floor(xx / 200) % 3
    }

    function nx(xx, Ex, Hx) {
      xx.setGameMesh(Ex, {
        uvOffset: [0, Hx / 3]
      })
    }
    const wx = [.12, .025, .12],
      Dx = [{
        style: {
          colours: [
            [176, 176, 182],
            [128, 128, 134]
          ],
          alpha: .6,
          size: [.18, .32],
          life: [1.6, 2.6],
          power: [.5, .8],
          lift: .12,
          spread: .12,
          count: 6,
          blendMode: vx.f.Standard,
          soft: !0
        },
        perSecond: 7
      }, {
        style: {
          colours: [
            [255, 190, 80],
            [255, 110, 35]
          ],
          alpha: 1,
          size: [.04, .07],
          life: [.6, 1.1],
          power: [1, 1.8],
          lift: -.6,
          spread: .35,
          count: 10,
          blendMode: vx.f.Add,
          soft: !1
        },
        perSecond: 6
      }];
    class Fx {
      constructor() {
        this.puffers = null, this.smokes = [], this.renderFrame = 0, this.shownFireFrame = -1, this.centre = [0, 0, 0]
      }
      start(xx, Ex) {
        const Hx = xx.getBlockId(Ex[0], Ex[1], Ex[2]);
        if ("Furnace" !== xx.getMetaInfo(Hx).rootName) return;
        const Kx = performance.now();
        let rx = this.smokes.find((xx => xx.pos[0] === Ex[0] && xx.pos[1] === Ex[1] && xx.pos[2] === Ex[2] && xx.fT === Hx));
        if (rx || (rx = {
            pos: [Ex[0], Ex[1], Ex[2]],
            fT: Hx,
            endMs: Kx,
            lastBurstMs: -1 / 0,
            pending: new Array(Dx.length).fill(0),
            fire: bx(xx, Ex, Hx)
          }, this.smokes.push(rx), null !== rx.fire && (nx(xx, rx.fire, Qx(Kx)), this.shownFireFrame = -1)), rx.endMs = Kx + 6e3, this.smokes.length > 4) {
          const Ex = this.smokes.reduce(((xx, Ex) => Ex.endMs < xx.endMs ? Ex : xx));
          Xx(xx, Ex), this.smokes.splice(this.smokes.indexOf(Ex), 1)
        }
        Kx - rx.lastBurstMs >= 300 && (rx.lastBurstMs = Kx, Dx.forEach(((xx, Ex) => {
          rx.pending[Ex] += xx.style.count
        })))
      }
      onAfterRender(xx, Ex) {
        if (0 === this.smokes.length) return;
        this.renderFrame++;
        const Hx = performance.now();
        this.smokes = this.smokes.filter((Ex => {
          const [Kx, rx, vx] = Ex.pos, Bx = Hx < Ex.endMs && xx.getBlockId(Kx, rx, vx) === Ex.fT;
          return Bx || Xx(xx, Ex), Bx
        }));
        const Kx = Qx(Hx);
        if (Kx !== this.shownFireFrame) {
          this.shownFireFrame = Kx;
          for (const Ex of this.smokes) null !== Ex.fire && nx(xx, Ex.fire, Kx)
        }
        if (!xx.particlesEnabled()) {
          for (const xx of this.smokes) xx.pending.fill(0);
          return
        }
        const rx = Math.min(Ex, 250) / 1e3;
        for (const vx of this.smokes) {
          const [Ex, Kx, Bx] = vx.pos;
          if (0 !== xx.getBlockId(Ex, Kx + 1, Bx)) {
            vx.pending.fill(0);
            continue
          }
          const ox = (vx.endMs - Hx) / 6e3,
            fx = this.centre;
          fx[0] = Ex + .5, fx[1] = Kx + 1.275, fx[2] = Bx + .5, Dx.forEach(((Ex, Hx) => {
            vx.pending[Hx] += Ex.perSecond * ox * rx;
            const Kx = Math.floor(vx.pending[Hx]);
            Kx > 0 && this.emit(xx, Hx, fx, Kx) && (vx.pending[Hx] -= Kx)
          }))
        }
      }
      dispose(xx) {
        for (const Hx of this.smokes) Xx(xx, Hx);
        this.smokes = [];
        for (const Hx of null !== (Ex = this.puffers) && void 0 !== Ex ? Ex : []) {
          var Ex;
          Hx.dispose()
        }
        this.puffers = null
      }
      emit(xx, Ex, Hx, Kx) {
        return this.puffers ??= Dx.map((xx => {
          let {
            style: Ex,
            perSecond: Hx
          } = xx;
          const Kx = (Ex.count / .3 + Hx) * Ex.life[1];
          return new ax.c(Ex, Math.ceil(4 * Kx), wx)
        })), this.puffers[Ex].emit(xx, Hx, this.renderFrame, Kx)
      }
    }

    function Xx(xx, Ex) {
      null !== Ex.fire && (xx.disposeGameMesh(Ex.fire), Ex.fire = null)
    }

    function qx() {
      let xx;
      const Ex = new Fx;
      return {
        onCreate(Ex) {
          xx = Ex
        },
        onReceivedMessageFromServer(Hx, Kx) {
          Hx === Bx.w && Ex.start(xx, Kx)
        },
        onAfterRender(Hx) {
          Ex.onAfterRender(xx, Hx)
        },
        onClose() {
          Ex.dispose(xx)
        }
      }
    }
    var gx = Hx(873),
      Vx = Hx(42793),
      Ix = Hx(43621),
      lx = Hx(43633);
    class yx {
      constructor(xx, Ex, Hx) {
        this.api = xx, this.wearer = Ex, this.name = Hx, this.model = null, this.madeFrom = null, this.perchedWith = null, this.motion = new Ix.d, this.trail = void 0, this.trailAllowed = !1, this.shown = !1, this.raised = 0, this.rise = 0, this.trail = new Ux(xx, {
          local: !1
        })
      }
      update(xx) {
        var Ex;
        const Hx = (0, Vx.c)(this.name);
        if (!Hx) return void this.dispose();
        if (!this.madeFrom || this.madeFrom.model === Hx.model && this.madeFrom.scale === Hx.scale || this.freeModel(), !this.model && (this.model = this.api.createCosmeticModel(Hx.model, Hx.scale), this.madeFrom = Hx, !this.model)) return this.trail.stop(), void this.raiseNametag(0);
        if (!(xx.drawn && !xx.ownFirstPerson)) return this.trail.update(this.trailOf(Hx), null, 0), this.setShown(!1), this.raiseNametag(0), void this.motion.reset();
        const Kx = this.motion.step({
          dt: xx.dt,
          feet: xx.feet,
          heading: xx.heading,
          headTopY: xx.headTopY + this.rise,
          tuning: Hx,
          timeS: xx.timeS
        });
        this.model.setPose(Kx.pos, Kx.yaw + Math.PI), this.model.setClip(null !== (Ex = Kx.clip) && void 0 !== Ex ? Ex : null);
        const rx = Kx.seated ? Hx : null;
        rx !== this.perchedWith && (this.perchedWith = rx, this.setPerch()), this.setShown(!0), this.raiseNametag(Hx.nametagRaise + this.rise), this.trail.update(this.trailOf(Hx), "flying" === Kx.mode && Kx.moving ? Kx.pos : null, Kx.yaw)
      }
      allowTrail(xx) {
        this.trailAllowed = xx
      }
      wearOver(xx) {
        xx !== this.rise && (this.rise = xx, this.setPerch())
      }
      refreshNametag() {
        0 !== this.raised && this.api.setNametagOffset(this.wearer, this.raised)
      }
      dispose() {
        this.freeModel(), this.trail.stop(), this.raiseNametag(0)
      }
      trailOf(xx) {
        var Ex;
        return this.trailAllowed && null !== (Ex = xx.trail) && void 0 !== Ex ? Ex : null
      }
      raiseNametag(xx) {
        xx !== this.raised && (this.raised = xx, this.api.setNametagOffset(this.wearer, xx))
      }
      freeModel() {
        var xx;
        null === (xx = this.model) || void 0 === xx || xx.dispose(), this.model = null, this.madeFrom = null, this.perchedWith = null, this.shown = !1, this.motion.reset()
      }
      setPerch() {
        var xx;
        const Ex = this.perchedWith;
        var Hx;
        if (!Ex) return void(null === (Hx = this.model) || void 0 === Hx || Hx.setPerch(null));
        const [Kx, rx, vx] = Ex.perchOffset;
        null === (xx = this.model) || void 0 === xx || xx.setPerch({
          nr: this.wearer,
          offset: [Kx, rx + this.rise, vx],
          yaw: Ex.yawOffset
        })
      }
      setShown(xx) {
        this.model && xx !== this.shown && (this.shown = xx, this.model.setVisible(xx))
      }
    }
    class Ux {
      constructor(xx, Ex) {
        this.api = xx, this.opts = Ex, this.particles = null, this.madeFrom = null, this.half = [0, 0, 0], this.emitting = !1, this.centre = [0, 0, 0]
      }
      update(xx, Ex, Hx) {
        let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== Ex;
        if (xx !== this.madeFrom && this.stop(), !xx) return;
        const rx = Kx && null !== Ex;
        if (Ex) {
          const {
            centre: Kx
          } = this;
          if ((0, Ix.h)(Kx, Ex, xx.offset, Math.sin(Hx), Math.cos(Hx)), this.particles) this.particles.moveTo(Kx, this.half);
          else if (rx) {
            const Ex = (0, lx.d)(xx);
            this.half = Ex.half, this.particles = this.api.createParticles({
              ...Ex.opts,
              isLocal: this.opts.local
            }, {
              pos: Kx,
              half: Ex.half
            }), this.madeFrom = xx, this.emitting = !0
          }
        }
        this.particles && rx !== this.emitting && (this.emitting = rx, this.particles.setEmitRate(rx ? xx.particles.emitRate : 0))
      }
      stop() {
        var xx;
        null === (xx = this.particles) || void 0 === xx || xx.stop(), this.particles = null, this.madeFrom = null
      }
    }
    class kx {
      constructor(xx, Ex) {
        this.name = Ex, this.particles = void 0, this.particles = new Ux(xx, {
          local: !0
        })
      }
      update(xx) {
        const Ex = (0, Vx.b)(this.name),
          Hx = null !== Ex && (xx.ownFirstPerson ? Ex.ownInFirstPerson : xx.drawn);
        this.particles.update(Ex, xx.placed ? xx.feet : null, xx.heading, Hx)
      }
      stop() {
        this.particles.stop()
      }
    }
    const Mx = .25,
      Jx = 48,
      ex = 4,
      mx = 24,
      Lx = 12,
      Ox = 12,
      Wx = .6,
      ix = 1 / gx.f.playerEyeToHeightRatio;

    function zx(xx, Ex, Hx) {
      const Kx = xx.filter((xx => xx[Ex] <= Jx));
      return Kx.sort(((xx, Hx) => xx[Ex] - Hx[Ex])), new Set(Kx.slice(0, Hx).map((xx => xx.id)))
    }

    function Nx() {
      let xx;
      const Ex = new Map;
      let Hx = 0,
        Kx = 0;
      const rx = [0, 0, 0],
        vx = {
          feet: rx,
          placed: !1,
          heading: 0,
          headTopY: 0,
          drawn: !1,
          ownFirstPerson: !1,
          dt: 0,
          timeS: 0
        };

      function Bx(xx) {
        var Ex, Hx;
        null === (Ex = xx.pet) || void 0 === Ex || Ex.dispose(), null === (Hx = xx.aura) || void 0 === Hx || Hx.stop()
      }

      function ox(Ex, Hx) {
        var Kx, Bx;
        const {
          id: ox
        } = Ex, fx = xx.readDrawnPosition(ox, rx) ? xx.getDrawnHeading(ox) : null, cx = null === fx ? null : xx.getDrawnEyeHeight(ox);
        if (vx.placed = null !== fx && null !== cx, null === fx || null === cx) vx.drawn = !1, vx.ownFirstPerson = !1;
        else {
          const Ex = Hx.cameraPosition;
          vx.heading = fx, vx.headTopY = rx[1] + cx * ix, vx.drawn = xx.isAlive(ox) && xx.isEntityDrawn(ox), vx.ownFirstPerson = xx.isLocalPlayer(ox) && xx.isAlive(ox) && Math.hypot(Ex[0] - rx[0], Ex[1] - rx[1] - cx, Ex[2] - rx[2]) < Wx
        }
        null === (Kx = Ex.pet) || void 0 === Kx || Kx.update(vx), null === (Bx = Ex.aura) || void 0 === Bx || Bx.update(vx)
      }
      return {
        onCreate(Ex) {
          xx = Ex
        },
        onAfterRender(fx, cx) {
          const Tx = fx / 1e3;
          Kx += Tx, Hx -= Tx, Hx <= 0 && (Hx = Mx, function(Hx) {
            const Kx = [];
            for (const Bx of xx.getPlayerIds()) {
              const vx = xx.getPlayerCosmetics(Bx);
              if (!vx) continue;
              const ox = void 0 !== vx.pet && (0, Vx.c)(vx.pet) ? vx.pet : null,
                fx = void 0 !== vx.aura && (0, Vx.b)(vx.aura) ? vx.aura : null;
              if (null === ox && null === fx || !xx.readDrawnPosition(Bx, rx)) continue;
              const cx = Math.hypot(rx[0] - Hx[0], rx[1] - Hx[1], rx[2] - Hx[2]),
                Tx = Ex.get(Bx);
              Kx.push({
                id: Bx,
                pet: ox,
                aura: fx,
                rise: null === ox ? 0 : (0, Ix.e)(vx, (Ex => xx.isArmourPartWorn(Bx, Ex))),
                petDist: null === ox ? 1 / 0 : cx - (null !== Tx && void 0 !== Tx && Tx.pet ? ex : 0),
                auraDist: null === fx ? 1 / 0 : cx - (null !== Tx && void 0 !== Tx && Tx.aura ? ex : 0)
              })
            }
            const vx = zx(Kx, "petDist", mx),
              ox = xx.particlesEnabled(),
              fx = ox ? zx(Kx, "auraDist", Lx) : new Set,
              cx = ox ? zx(Kx.filter((xx => {
                var Ex;
                return null !== xx.pet && vx.has(xx.id) && void 0 !== (null === (Ex = (0, Vx.c)(xx.pet)) || void 0 === Ex ? void 0 : Ex.trail)
              })), "petDist", Ox) : new Set,
              Tx = new Set;
            for (const {
                id: rx,
                pet: Bx,
                aura: Gx,
                rise: ux
              }
              of Kx) {
              var px, hx, Px, Zx, jx;
              const Hx = null !== (px = Ex.get(rx)) && void 0 !== px ? px : {
                  id: rx,
                  pet: null,
                  aura: null
                },
                Kx = vx.has(rx) ? Bx : null,
                ox = fx.has(rx) ? Gx : null;
              var Yx, Sx, dx;
              (null === (hx = Hx.pet) || void 0 === hx ? void 0 : hx.name) !== Kx ? (null === (Yx = Hx.pet) || void 0 === Yx || Yx.dispose(), Hx.pet = null === Kx ? null : new yx(xx, rx, Kx)) : null === (Sx = Hx.pet) || void 0 === Sx || Sx.refreshNametag(), null === (Px = Hx.pet) || void 0 === Px || Px.wearOver(ux), null === (Zx = Hx.pet) || void 0 === Zx || Zx.allowTrail(cx.has(rx)), (null === (jx = Hx.aura) || void 0 === jx ? void 0 : jx.name) !== ox && (null === (dx = Hx.aura) || void 0 === dx || dx.stop(), Hx.aura = null === ox ? null : new kx(xx, ox)), (Hx.pet || Hx.aura) && (Ex.set(rx, Hx), Tx.add(rx))
            }
            for (const [xx, rx] of Ex) Tx.has(xx) || (Bx(rx), Ex.delete(xx))
          }(cx.cameraPosition)), vx.dt = Tx, vx.timeS = Kx;
          for (const xx of Ex.values()) ox(xx, cx)
        },
        onClose() {
          for (const xx of Ex.values()) Bx(xx);
          Ex.clear()
        }
      }
    }
    var Cx = Hx(11399);
    const sx = "skyblockLoot",
      xE = "autoPickupClick";
    var EE = Hx(2087);

    function HE(xx, Ex) {
      return [{
        timeFraction: 0,
        minColor: [255 * xx[0], 255 * xx[1], 255 * xx[2], 1],
        maxColor: [255 * Ex[0], 255 * Ex[1], 255 * Ex[2], 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }]
    }
    const KE = [0, 0, 0],
      rE = {
        texture: "glint",
        mipmaps: !1,
        capacity: 24,
        minLifeTime: .18,
        maxLifeTime: .35,
        minSize: .07,
        maxSize: .14,
        minEmitPower: 0,
        maxEmitPower: 0,
        emitRate: 12,
        dir1: KE,
        dir2: KE,
        blendMode: vx.f.OneOne
      },
      vE = {
        ...rE,
        colorGradients: HE([1, .88, .38], [1, .65, .15])
      },
      BE = {
        ...rE,
        colorGradients: HE([.55, .95, 1], [.9, 1, 1])
      },
      oE = [.5, .5, .5],
      fE = {
        texture: "glint",
        mipmaps: !1,
        capacity: 24,
        minLifeTime: .2,
        maxLifeTime: .4,
        minSize: .12,
        maxSize: .22,
        minEmitPower: .5,
        maxEmitPower: 1.5,
        emitRate: 0,
        colorGradients: HE([1, .12, .12], [1, .35, .2]),
        blendMode: vx.f.OneOne
      };
    class cE {
      constructor() {
        this.drops = new Map
      }
      Lp(xx, Ex) {
        if ("overflowFlash" === Ex.kind) {
          const [Hx, Kx, rx] = Ex.position, vx = xx.createParticles(fE, {
            pos: [Hx, Kx, rx],
            half: oE
          });
          return vx.emit(18), void vx.stop()
        }
        this.drops.has(Ex.itemId) || this.drops.set(Ex.itemId, {
          owner: Ex.owner,
          cosmetic: Ex.cosmetic,
          pickupDelayCleared: !1,
          seen: !1,
          markedAt: performance.now(),
          lastMovingAt: 0,
          lastPosition: [0, 0, 0],
          particles: null
        })
      }
      zp(xx) {
        if (0 === this.drops.size) return;
        const Ex = performance.now(),
          Hx = xx.getCameraPosition();
        let Kx = 0;
        for (const vx of this.drops.values()) null !== vx.particles && Kx++;
        for (const [vx, Bx] of this.drops) {
          const ox = xx.getPositionView(vx);
          if (null === ox) {
            var rx;
            if (Bx.seen || Ex - Bx.markedAt > 5e3) null !== Bx.particles && Kx--, null === (rx = Bx.particles) || void 0 === rx || rx.stop(), this.drops.delete(vx);
            continue
          }
          Bx.cosmetic || !xx.isLocalPlayer(Bx.owner) || Bx.pickupDelayCleared || (xx.clearPickupDelay(vx), Bx.pickupDelayCleared = !0);
          const fx = Bx.lastPosition,
            cx = Bx.seen && (ox[0] - fx[0]) ** 2 + (ox[1] - fx[1]) ** 2 + (ox[2] - fx[2]) ** 2 > 4e-4,
            Tx = (ox[0] - Hx[0]) ** 2 + (ox[1] - Hx[1]) ** 2 + (ox[2] - Hx[2]) ** 2 < 2025;
          Bx.seen = !0, fx[0] = ox[0], fx[1] = ox[1], fx[2] = ox[2], cx && (Bx.lastMovingAt = Ex), null !== Bx.particles && (!Tx || Ex - Bx.lastMovingAt > 500) && (Bx.particles.stop(), Bx.particles = null, Kx--), cx && Tx && null === Bx.particles && Kx < 32 && (Bx.particles = xx.createParticles(Bx.cosmetic ? BE : vE, {
            pos: ox
          }), Kx++), null !== Bx.particles && (Bx.particles.moveTo(ox), Bx.particles.setEmitRate(cx ? 12 : 0)), !cx && null === Bx.particles && Ex - Math.max(Bx.lastMovingAt, Bx.markedAt) > 2e3 && this.drops.delete(vx)
        }
      }
      dispose() {
        for (const Ex of this.drops.values()) {
          var xx;
          null === (xx = Ex.particles) || void 0 === xx || xx.stop()
        }
        this.drops.clear()
      }
    }
    const TE = new Set;

    function pE() {
      let xx;
      const Ex = new cE;
      return {
        onCreate(Ex) {
          xx = Ex
        },
        onReceivedMessageFromServer(Hx, Kx) {
          if (Hx === sx) Ex.Lp(xx, Kx);
          else if (Hx === xE) {
            const xx = Kx,
              Ex = `${xx.id}|${xx.value}`;
            TE.has(Ex) || (TE.add(Ex), (0, EE.i)({
              id: xx.id,
              value: xx.value
            }))
          }
        },
        zp() {
          Ex.zp(xx)
        },
        onClose() {
          Ex.dispose()
        }
      }
    }
    var hE = Hx(64134),
      PE = Hx(40909);
    const ZE = "worldBuilderSelection";
    var jE = Hx(43457),
      YE = Hx(64141);
    const SE = .06,
      dE = .02,
      GE = {
        rgb: [1, 1, 1],
        alpha: .8,
        onTop: !0
      },
      uE = {
        rgb: [1, 1, 1],
        alpha: .06
      },
      aE = (jE.k + dE) / jE.k,
      RE = (0, jE.c)().map((xx => {
        let [Ex, Hx, Kx, rx, vx, Bx] = xx;
        return [Ex * aE, Hx * aE, Kx * aE, rx * aE, vx * aE, Bx * aE]
      })),
      tE = [{
        rgb: [1, .45, .35],
        alpha: jE.o
      }, {
        rgb: [.35, .65, 1],
        alpha: jE.o
      }];

    function AE() {
      let xx, Ex = [];
      const Hx = [null, null];

      function rx(Ex, Kx) {
        const rx = Hx[Ex];
        null !== rx ? xx.setGameMesh(rx, Kx ? {
          anchor: Kx,
          visible: !0
        } : {
          visible: !1
        }) : Kx && (Hx[Ex] = (0, YE.n)(xx, RE, tE[Ex], Kx))
      }
      return {
        onCreate(Ex) {
          xx = Ex
        },
        onReceivedMessageFromServer(Hx, vx) {
          Hx === ZE && function(Hx) {
            let [vx, Bx] = Hx;
            for (const Kx of Ex) xx.disposeGameMesh(Kx);
            if (Ex = [], vx && Bx) {
              const {
                low: Hx,
                high: rx
              } = (0, Kx.ac)(vx, Bx), ox = [rx[0] + 1, rx[1] + 1, rx[2] + 1], fx = [(Hx[0] + ox[0]) / 2, (Hx[1] + ox[1]) / 2, (Hx[2] + ox[2]) / 2], cx = [ox[0] - Hx[0] + 2 * dE, ox[1] - Hx[1] + 2 * dE, ox[2] - Hx[2] + 2 * dE];
              Ex = [(0, YE.m)(xx, [
                [fx, cx]
              ], uE), (0, YE.m)(xx, (0, YE.o)(Hx, ox, SE), GE)]
            }
            rx(0, vx), rx(1, (0, PE.i)(vx, Bx) ? null : Bx)
          }(vx)
        }
      }
    }

    function bE(xx, Ex, Hx, Kx) {
      return {
        cosmeticCompanions: Nx(),
        dialogue: ux(Kx.localPlayerId),
        fishing: Sx(Kx.localPlayerId),
        furnaceSmoke: qx(),
        ironChest: rx(),
        lavaParticles: (0, hE.e)(Kx.localPlayerId),
        localBlockBroken: (0, Cx.b)(),
        magnetLoot: pE(),
        worldBuilderSelection: AE()
      }
    }

    function QE(xx, Ex) {
      for (const rx of [xx, ...null !== Ex && void 0 !== Ex ? Ex : []]) try {
        var Hx;
        null === rx || void 0 === rx || null === (Hx = rx.onClose) || void 0 === Hx || Hx.call(rx)
      } catch (Kx) {
        console.error("Error in client onClose callback", Kx)
      }
    }
  },
  64141: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => fx,
      f: () => Bx,
      i: () => ox,
      l: () => cx,
      m: () => px,
      n: () => hx,
      o: () => Tx
    });
    const Kx = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      rx = [0, 1, 2, 0, 2, 3],
      vx = [4, 5];

    function Bx(xx, Ex, Hx, Kx, rx) {
      for (let Bx = 0; Bx < 6; Bx++) vx.includes(Bx) === rx && Px(xx, Ex, Hx, Kx, Bx)
    }

    function ox(xx, Ex, Hx, Kx) {
      for (let rx = 0; rx < 6; rx++) Px(xx, Ex, Hx, Kx, rx)
    }

    function fx(xx, Ex, Hx, Kx, rx) {
      for (let vx = 0; vx < 3; vx++) {
        const [Bx, fx] = [(vx + 1) % 3, (vx + 2) % 3];
        for (const cx of [-1, 1])
          for (const Tx of [-1, 1]) {
            const px = [Hx[0], Hx[1], Hx[2]];
            px[Bx] += cx * Kx[Bx] / 2, px[fx] += Tx * Kx[fx] / 2;
            const hx = [rx, rx, rx];
            hx[vx] = Kx[vx] + rx, ox(xx, Ex, px, hx)
          }
      }
    }

    function cx(xx, Ex, Hx, vx, Bx) {
      for (let ox = 0; ox < 6; ox++)
        for (const fx of [0, 1]) {
          const [cx, Tx, px] = [fx + 2, fx + 1, (fx + 3) % 4], hx = xx.length / 3;
          for (const [Ex, rx] of [
              [fx, Tx],
              [cx, Tx],
              [cx, px],
              [fx, px]
            ])
            for (let fx = 0; fx < 3; fx++) {
              const cx = Kx[3 * (4 * ox + Ex) + fx],
                Tx = Kx[3 * (4 * ox + rx) + fx];
              xx.push((cx + (Tx - cx) * Bx) * vx / 2 + Hx[fx])
            }
          for (const xx of rx) Ex.push(hx + xx)
        }
    }

    function Tx(xx, Ex, Hx) {
      const Kx = [Ex[0] - xx[0], Ex[1] - xx[1], Ex[2] - xx[2]],
        rx = [(xx[0] + Ex[0]) / 2, (xx[1] + Ex[1]) / 2, (xx[2] + Ex[2]) / 2],
        vx = [];
      for (let Bx = 0; Bx < 3; Bx++) {
        const ox = (Bx + 1) % 3,
          fx = (Bx + 2) % 3;
        for (const cx of [xx[ox], Ex[ox]])
          for (const Tx of [xx[fx], Ex[fx]]) {
            const xx = [0, 0, 0],
              Ex = [Hx, Hx, Hx];
            xx[Bx] = rx[Bx], Ex[Bx] = Kx[Bx] + Hx, xx[ox] = cx, xx[fx] = Tx, vx.push([xx, Ex])
          }
      }
      return vx
    }

    function px(xx, Ex, Hx) {
      const Kx = Ex[0][0],
        rx = [],
        vx = [];
      for (const [Bx, fx] of Ex) ox(rx, vx, [Bx[0] - Kx[0], Bx[1] - Kx[1], Bx[2] - Kx[2]], fx);
      return xx.createGameMesh({
        positions: rx,
        indices: vx
      }, Hx, Kx)
    }

    function hx(xx, Ex, Hx, Kx) {
      const rx = [],
        vx = [];
      for (const [Bx, fx, cx, Tx, px, hx] of Ex) ox(rx, vx, [Tx + .5, px + .5, hx + .5], [Bx, fx, cx]);
      return xx.createGameMesh({
        positions: rx,
        indices: vx
      }, Hx, Kx)
    }

    function Px(xx, Ex, Hx, vx, Bx) {
      let [ox, fx, cx] = Hx, [Tx, px, hx] = vx;
      const Px = xx.length / 3;
      for (let rx = 4 * Bx; rx < 4 * Bx + 4; rx++) xx.push(Kx[3 * rx] * Tx / 2 + ox, Kx[3 * rx + 1] * px / 2 + fx, Kx[3 * rx + 2] * hx / 2 + cx);
      for (const Kx of rx) Ex.push(Px + Kx)
    }
  },
  11399: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => vx,
      e: () => rx
    });
    var Kx = Hx(30);
    const rx = "localBlockBroken";

    function vx() {
      return {
        onPlayerChangeBlock(xx, Ex, Hx, vx, Bx, ox) {
          "Air" === ox && Kx.l.ap(rx)
        }
      }
    }
  },
  40909: (xx, Ex, Hx) => {
    function Kx(xx, Ex) {
      return null === xx || null === Ex ? xx === Ex : xx[0] === Ex[0] && xx[1] === Ex[1] && xx[2] === Ex[2]
    }

    function rx(xx) {
      return [xx[0] + .5, xx[1] + .5, xx[2] + .5]
    }
    Hx.d(Ex, {
      e: () => rx,
      i: () => Kx
    })
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);