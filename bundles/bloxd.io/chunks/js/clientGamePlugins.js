export const id = 36;
export const ids = [36];
export const modules = {
  41687: (xx, px, gx) => {
    gx.d(px, {
      A: () => Ux,
      e: () => ax,
      g: () => Zx,
      h: () => kx,
      k: () => Px,
      n: () => bx,
      r: () => Fx,
      u: () => fx,
      x: () => zx
    });
    const Zx = 1.001,
      Px = .501,
      Ux = .025,
      bx = .75,
      Fx = .375,
      fx = 1 - (1 - bx) / (1 - Fx);

    function zx(xx) {
      return xx * (1 - Fx) / (1 - Fx * xx)
    }
    const kx = .08,
      sx = 4;

    function ax() {
      const xx = Px,
        px = Ux,
        gx = xx - px / 2,
        Zx = (2 * xx - 2 * px) / (2 * sx - 1),
        bx = [];
      for (const Px of [-gx, gx])
        for (const Ux of [-gx, gx])
          for (let gx = 0; gx < sx; gx++) {
            const Fx = -xx + px + Zx * (2 * gx + .5);
            bx.push([Zx, px, px, Fx, Px, Ux]), bx.push([px, Zx, px, Px, Fx, Ux]), bx.push([px, px, Zx, Px, Ux, Fx])
          }
      for (const Px of [-gx, gx])
        for (const xx of [-gx, gx])
          for (const Zx of [-gx, gx]) bx.push([px, px, px, Px, xx, Zx]);
      return bx
    }
  },
  42889: (xx, px, gx) => {
    function Zx(xx) {
      return void 0 === xx ? void 0 : [xx[0], xx[1], xx[2]]
    }

    function Px(xx) {
      const px = xx.particles;
      return {
        opts: {
          texture: px.texture,
          capacity: px.capacity,
          minLifeTime: px.minLifeTime,
          maxLifeTime: px.maxLifeTime,
          minSize: px.minSize,
          maxSize: px.maxSize,
          minEmitPower: px.minEmitPower,
          maxEmitPower: px.maxEmitPower,
          emitRate: px.emitRate,
          gravity: Zx(px.gravity),
          dir1: Zx(px.dir1),
          dir2: Zx(px.dir2),
          colorGradients: px.colorGradients,
          blendMode: px.blendMode
        },
        half: [px.width / 2, px.height / 2, px.depth / 2]
      }
    }
    gx.d(px, {
      e: () => Px
    })
  },
  42881: (xx, px, gx) => {
    gx.d(px, {
      e: () => Px,
      f: () => Zx
    });
    const Zx = 130,
      Px = {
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
  40861: (xx, px, gx) => {
    gx.d(px, {
      e: () => Ux,
      h: () => zx,
      k: () => fx,
      n: () => bx
    });
    var Zx = gx(142);
    const Px = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}'),
      Ux = "PetRoot";
    let bx = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      Fx = Px;
    new Map, new Map, new Map;

    function fx(xx) {
      var px;
      return null !== (px = (0, Zx.d)(bx, xx)) && void 0 !== px ? px : null
    }

    function zx(xx) {
      var px;
      return null !== (px = (0, Zx.d)(Fx, xx)) && void 0 !== px ? px : null
    }
  },
  42876: (xx, px, gx) => {
    gx.d(px, {
      e: () => Fx,
      g: () => zx,
      k: () => fx,
      o: () => sx
    });
    var Zx = gx(142),
      Px = gx(2935),
      Ux = gx(42881);
    const bx = ["hat", "head"];
    class Fx {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        this.random = xx, this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          moving: !1,
          clip: void 0
        }, this.TI = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
      }
      step(xx) {
        var px;
        const {
          feet: gx,
          heading: Zx,
          tuning: Px
        } = xx, Ux = Math.min(Math.max(xx.dt, 0), .1), {
          pose: bx,
          TI: Fx,
          target: zx
        } = this;
        if (this.started && Ux > 0) {
          const xx = Math.hypot(gx[0] - this.lastFeet[0], gx[1] - this.lastFeet[1], gx[2] - this.lastFeet[2]);
          this.speed += (xx / Ux - this.speed) * Math.min(Ux / .15, 1)
        }
        this.lastFeet[0] = gx[0], this.lastFeet[1] = gx[1], this.lastFeet[2] = gx[2];
        const kx = this.speed > .3;
        this.stillS = kx ? 0 : this.stillS + Ux;
        const ax = this.stillS >= .6 && !this.tricking(Px) ? "perched" : "flying";
        "flying" === ax && "perched" === bx.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += Ux, this.stepTrick(Px, "flying" === ax && kx && this.sinceTakeOffS >= .4, Ux), bx.mode = ax, bx.moving = kx;
        const wx = Math.sin(Zx),
          Nx = Math.cos(Zx);
        "perched" === ax ? (sx(zx, gx, Px.perchOffset, wx, Nx), zx[1] += xx.headTopY - gx[1]) : (sx(zx, gx, Px.followOffset, wx, Nx), zx[1] += fx(Px, xx.timeS));
        const {
          pos: lx
        } = bx, Ix = Math.hypot(zx[0] - lx[0], zx[1] - lx[1], zx[2] - lx[2]);
        if (!this.started || Ix > 8 || "perched" === ax && (this.perchLocked || Ix < .05)) this.perchLocked = this.started && "perched" === ax, lx[0] = zx[0], lx[1] = zx[1], lx[2] = zx[2], Fx[0] = Fx[1] = Fx[2] = 0;
        else {
          const xx = Px.followStiffness;
          for (let px = 0; px < 3; px++) Fx[px] += (xx * xx * (zx[px] - lx[px]) - 2 * xx * Fx[px]) * Ux, lx[px] += Fx[px] * Ux
        }
        const cx = Zx + Px.yawOffset;
        var vx;
        return this.started ? bx.yaw += ((vx = cx - bx.yaw) - 2 * Math.PI * Math.round(vx / (2 * Math.PI))) * Math.min(8 * Ux, 1) : bx.yaw = cx, this.started = !0, bx.seated = "perched" === ax && this.perchLocked, bx.clip = null === (px = Px.clips) || void 0 === px ? void 0 : px[this.sP(ax, Px)], bx
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN, this.pose.mode = "flying", this.pose.seated = !1, this.pose.moving = !1
      }
      tricking(xx) {
        return void 0 !== xx.trick && this.trickS < xx.trick.lengthS
      }
      stepTrick(xx, px, gx) {
        var Zx;
        this.trickS += gx;
        const {
          trick: Px
        } = xx;
        Px && void 0 !== (null === (Zx = xx.clips) || void 0 === Zx ? void 0 : Zx.trick) && px && (Number.isNaN(this.untilTrickS) && (this.untilTrickS = this.trickGap(Px)), this.untilTrickS -= gx, this.untilTrickS <= 0 && !this.tricking(xx) && (this.trickS = 0, this.untilTrickS = this.trickGap(Px)))
      }
      trickGap(xx) {
        let {
          minGapS: px,
          maxGapS: gx
        } = xx;
        return px + (gx - px) * this.random()
      }
      sP(xx, px) {
        return "perched" === xx ? this.perchLocked ? "perch" : "land" : this.tricking(px) ? "trick" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function fx(xx, px) {
      return xx.bobAmplitude * Math.sin(2 * Math.PI * xx.bobHz * px)
    }

    function zx(xx, px) {
      let gx = Ux.f;
      for (const Fx of bx) {
        const bx = xx[Fx];
        if (void 0 === bx) continue;
        const fx = (0, Zx.d)(Ux.e[Fx], bx);
        void 0 !== fx && fx > gx && !kx((0, Zx.d)(Px.i[Fx], bx), px) && (gx = fx)
      }
      return (gx - Ux.f) / 64
    }

    function kx(xx, px) {
      var gx;
      const Zx = null !== (gx = null === xx || void 0 === xx ? void 0 : xx.attachments) && void 0 !== gx ? gx : [];
      return Zx.length > 0 && Zx.every((xx => {
        var gx, Zx;
        return null !== (gx = null === (Zx = xx.hideOnArmourPartsEquip) || void 0 === Zx ? void 0 : Zx.some(px)) && void 0 !== gx && gx
      }))
    }

    function sx(xx, px, gx, Zx, Px) {
      const [Ux, bx, Fx] = gx;
      xx[0] = px[0] + Ux * Px + Fx * Zx, xx[1] = px[1] + bx, xx[2] = px[2] - Ux * Zx + Fx * Px
    }
  },
  6878: (xx, px, gx) => {
    gx.d(px, {
      c: () => Dx,
      e: () => yx
    });
    var Zx = gx(6886),
      Px = gx(475);
    const Ux = 120,
      bx = 260,
      Fx = 1.15,
      fx = 1.2,
      zx = 2,
      kx = 1.08,
      sx = .8,
      ax = .95,
      wx = 8,
      Nx = "[\"')\\]\u300d\u300f\uff09]*",
      lx = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${Nx}$`),
      Ix = new RegExp(`[?\uff1f]${Nx}$`),
      cx = new RegExp(`[!\uff01]${Nx}$`),
      vx = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      dx = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      Yx = new RegExp(`[${dx}]`),
      qx = new RegExp(`[${dx}]|[^${dx}]+`, "g"),
      hx = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function nx(xx) {
      let px = 2166136261;
      for (let gx = 0; gx < xx.length; gx++) px ^= xx.charCodeAt(gx), px = Math.imul(px, 16777619);
      return (px >>> 0) / 4294967295 * 2 - 1
    }

    function ox(xx) {
      var px;
      if (Yx.test(xx)) return 1;
      const gx = xx.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        Zx = gx.replace(/[^0-9]/g, "");
      if (Zx.length > 0 && !/\p{L}/u.test(gx)) return Math.min(Zx.length, 4);
      const Px = null !== (px = gx.match(hx)) && void 0 !== px ? px : [];
      if (0 === Px.length) {
        var Ux, bx;
        const xx = null !== (Ux = null === (bx = gx.match(/\p{L}/gu)) || void 0 === bx ? void 0 : bx.length) && void 0 !== Ux ? Ux : 0;
        return 0 === xx ? 0 : Math.min(Math.max(1, Math.round(xx / 2.5)), wx)
      }
      const Fx = gx.replace(/[^\p{L}]/gu, ""),
        fx = Px.length > 1 && "e" === Px.at(-1) && Fx.endsWith("e") && !Fx.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(xx.replace(/[^\p{L}]/gu, ""));
      return Math.min(Px.length - (fx ? 1 : 0), wx)
    }

    function Lx(xx) {
      return xx.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function Tx(xx) {
      const px = xx.replace(/[^\p{L}]/gu, "");
      return px.length >= 2 && px === px.toUpperCase() && px !== px.toLowerCase()
    }

    function Cx(xx, px) {
      var gx;
      const wx = px && (0, Zx.h)(px),
        Nx = null !== (gx = null === wx || void 0 === wx ? void 0 : wx.syllableMs) && void 0 !== gx ? gx : Zx.b,
        dx = function(xx) {
          const px = [];
          for (const Zx of (0, Px.bc)(xx))
            if ("string" === typeof Zx)
              for (const xx of Zx.split(/(\s+)/)) {
                if ("" === xx) continue;
                if (/^\s+$/.test(xx)) {
                  px.push({
                    kind: "space",
                    text: xx
                  });
                  continue
                }
                if (!Yx.test(xx)) {
                  px.push({
                    kind: "word",
                    text: xx,
                    delayMs: 0
                  });
                  continue
                }
                let Zx = !0;
                for (const Px of null !== (gx = xx.match(qx)) && void 0 !== gx ? gx : []) {
                  var gx;
                  const xx = px.at(-1);
                  Zx || "word" !== (null === xx || void 0 === xx ? void 0 : xx.kind) || Yx.test(Px) || /[\p{L}\p{N}]/u.test(Px) ? (Zx || px.push({
                    kind: "space",
                    text: "\u200b"
                  }), px.push({
                    kind: "word",
                    text: Px,
                    delayMs: 0
                  }), Zx = !1) : xx.text += Px
                }
              } else px.push({
                kind: "icon",
                text: Zx.icon,
                delayMs: 0
              });
          return px
        }(xx),
        hx = [];
      let Cx = [];
      for (const Zx of dx) "space" !== Zx.kind && (Cx.push(Zx), lx.test(Zx.text) && (hx.push(Cx), Cx = []));
      hx.push(Cx);
      const Hx = [];
      let Bx = 0;
      for (const Zx of hx) {
        var ex, Xx;
        const xx = null !== (ex = null === (Xx = Zx.at(-1)) || void 0 === Xx ? void 0 : Xx.text) && void 0 !== ex ? ex : "",
          px = Ix.test(xx),
          gx = cx.test(xx),
          Px = Zx.map((xx => "word" === xx.kind ? ox(xx.text) : 1)),
          dx = Px.findLastIndex((xx => xx > 0));
        for (const [Ix, cx] of Zx.entries()) {
          const xx = "word" === cx.kind,
            Zx = Px[Ix];
          cx.delayMs = Bx;
          for (let Px = 0; wx && Px < Zx; Px++) {
            const {
              intonation: Ux
            } = wx;
            let bx = dx > 0 ? -Ux.declineSemitones * (Ix / dx) : 0;
            bx += nx(`${Lx(cx.text)}|${Px}`) * Ux.variationSemitones;
            const lx = Math.min(1, Ux.variationSemitones);
            let vx = wx.glideSemitones,
              Yx = 1;
            gx && (bx += Ux.exclaimLiftSemitones, Yx *= Fx), px && Ix === dx && (bx += Ux.questionRiseSemitones * (Zx > 1 ? .5 + .5 * Px / (Zx - 1) : 1), Px === Zx - 1 && (vx = Math.abs(vx) + Ux.questionRiseSemitones / 2)), xx && Tx(cx.text) && (bx += zx * lx, Yx *= fx), Zx > 1 && 0 === Px && (bx += sx * lx, Yx *= kx), Hx.push({
              atMs: Bx + Px * Nx,
              semitones: bx,
              glideSemitones: vx,
              durationMs: Px < Zx - 1 ? Math.min(wx.durationMs, Nx * ax) : wx.durationMs,
              level: Yx
            })
          }
          Bx += Zx * Nx + (lx.test(cx.text) ? bx : vx.test(cx.text) ? Ux : 0)
        }
      }
      return {
        pieces: dx.map((xx => "space" === xx.kind ? xx : "icon" === xx.kind ? {
          kind: "icon",
          icon: xx.text,
          delayMs: xx.delayMs
        } : {
          kind: "word",
          text: xx.text,
          delayMs: xx.delayMs
        })),
        blips: Hx
      }
    }
    var Hx = gx(1429),
      Bx = gx(1480),
      ex = gx(2411);

    function Xx(xx) {
      if ("string" === typeof xx) return xx;
      const px = Bx.g.get().getCurrentLanguageCode();
      return (0, Hx.w)(px, xx.translationKey, (0, Hx.s)(xx.params, ex.b.shown))
    }

    function yx(xx) {
      const px = void 0 === xx.voice ? null : (0, Zx.j)(xx.voice),
        gx = px && (0, Zx.h)(px);
      return {
        plan: Cx(Xx(xx.line), gx),
        synth: gx
      }
    }

    function Dx(xx) {
      const px = [];
      let gx = [];
      for (const [Px, Ux] of xx.entries()) {
        var Zx;
        "space" === Ux.kind && (" " !== Ux.text || "icon" !== (null === (Zx = xx[Px + 1]) || void 0 === Zx ? void 0 : Zx.kind)) ? (gx.length > 0 && px.push(gx), px.push([Ux]), gx = []) : gx.push(Ux)
      }
      return gx.length > 0 && px.push(gx), px
    }
  },
  6892: (xx, px, gx) => {
    gx.d(px, {
      b: () => kx,
      e: () => sx
    });
    var Zx = gx(6900),
      Px = gx(24);
    const Ux = .25,
      bx = .85,
      Fx = .02,
      fx = .01;

    function zx(xx, px, gx, Zx, Px, Ux, Fx) {
      const {
        waveform: fx,
        pitchHz: zx,
        attackMs: kx,
        releaseMs: sx,
        lowpassHz: ax
      } = gx, wx = Px + Zx.durationMs / 1e3, Nx = zx * 2 ** (Zx.semitones / 12), lx = xx.createOscillator();
      lx.type = fx, lx.frequency.setValueAtTime(Nx, Px), lx.frequency.exponentialRampToValueAtTime(Nx * 2 ** (Zx.glideSemitones / 12), wx);
      const Ix = Px + Math.min(kx, Zx.durationMs) / 1e3,
        cx = xx.createGain();
      cx.gain.setValueAtTime(0, Px), cx.gain.linearRampToValueAtTime(Ux, Ix), cx.gain.linearRampToValueAtTime(Ux * bx, Math.max(Ix, wx - sx / 1e3)), cx.gain.linearRampToValueAtTime(0, wx);
      const vx = [lx];
      if (null !== ax) {
        const px = xx.createBiquadFilter();
        px.type = "lowpass", px.frequency.value = ax, vx.push(px)
      }
      vx.push(cx, px);
      for (let bx = 1; bx < vx.length; bx++) vx[bx - 1].connect(vx[bx]);
      return lx.onended = () => {
        for (const xx of vx.slice(0, -1)) xx.disconnect();
        Fx()
      }, lx.start(Px), lx.stop(wx), lx
    }

    function kx(xx, px, gx, Zx, Px, bx) {
      if (0 === Zx.length) return bx(), () => {};
      const kx = Ux * gx.volume * Px,
        sx = xx.createGain();
      sx.connect(px);
      const ax = xx.currentTime + Fx,
        wx = new Set;
      for (const Ux of Zx) {
        const px = zx(xx, sx, gx, Ux, ax + Ux.atMs / 1e3, kx * Ux.level, (() => {
          wx.delete(px), 0 === wx.size && (sx.disconnect(), bx())
        }));
        wx.add(px)
      }
      return () => {
        const px = xx.currentTime;
        sx.gain.setTargetAtTime(0, px, fx);
        for (const xx of wx) try {
          xx.stop(px + 5 * fx)
        } catch {}
      }
    }

    function sx(xx, px) {
      var gx;
      const Ux = Zx.Howler.ctx,
        bx = Zx.Howler.masterGain;
      if (!Ux || !bx || !Px.e.get("soundOnFromAd")) return () => {};
      const Fx = Zx.Howler;
      return null === (gx = Fx._autoResume) || void 0 === gx || gx.call(Fx), kx(Ux, bx, xx, px, Px.e.get("soundVolume"), (() => {
        var xx;
        null === (xx = Fx._autoSuspend) || void 0 === xx || xx.call(Fx)
      }))
    }
  },
  42873: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      closeClientGame: () => Tp,
      createDefaultClientPlugins: () => Lp
    });
    var Zx = gx(488);

    function Px() {
      let xx;
      return {
        onCreate(px) {
          xx = px
        },
        altVetoBlocks: ["Iron Chest"],
        onPlayerAttemptAltAction(px, gx, Px, Ux, bx, Fx) {
          var fx, zx;
          if ("Iron Chest" !== xx.getMetaInfo(bx).rootName) return;
          if (!xx.hasEffect(px, "Thief")) return;
          const kx = xx.getBlockData(gx, Px, Ux);
          return xx.getPlayerDbId(px) !== (null === kx || void 0 === kx || null === (fx = kx.persisted) || void 0 === fx || null === (zx = fx.shared) || void 0 === zx ? void 0 : zx.ownerDbId) ? (xx.sendMessage(px, [{
            str: {
              translationKey: "ironChest:thievesCannotOpen"
            },
            style: {
              color: Zx.I.redUiText
            }
          }]), "preventAction") : void 0
        }
      }
    }
    var Ux = gx(3595),
      bx = gx(792);
    const Fx = 8.4,
      fx = 1e-4,
      zx = .15,
      kx = .04,
      sx = [.12, .04, .12],
      ax = 26,
      wx = {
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
        blendMode: Ux.g.Standard
      },
      Nx = {
        texture: "bubble",
        mipmaps: !1,
        capacity: 96,
        minLifeTime: .3,
        maxLifeTime: .65,
        minSize: .08,
        maxSize: .19,
        minEmitPower: .2,
        maxEmitPower: .55,
        emitRate: ax,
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
        blendMode: Ux.g.Standard
      },
      lx = [0, 0, 0],
      Ix = [0, 0, 0];

    function cx(xx) {
      const px = new Map;
      let gx = null;

      function Zx(xx) {
        var px, gx;
        null === (px = xx.bubbles) || void 0 === px || px.stop(), null === (gx = xx.fish) || void 0 === gx || gx.stop()
      }

      function Px(gx) {
        if (!gx.readDrawnPosition(xx, Ix)) {
          for (const xx of px.values()) {
            var Zx;
            null === (Zx = xx.bubbles) || void 0 === Zx || Zx.setEmitRate(0)
          }
          return
        }
        const Px = performance.now();
        for (const [xx, bx] of px) {
          var Ux;
          if (null === (Ux = bx.bubbles) || void 0 === Ux || Ux.setEmitRate(0), !gx.readDrawnPosition(xx, lx)) continue;
          if (!((lx[0] - Ix[0]) ** 2 + (lx[1] - Ix[1]) ** 2 + (lx[2] - Ix[2]) ** 2 < 900)) continue;
          const px = Math.max(0, bx.biteAt - Px),
            Zx = bx.approachDurationMs > 0 ? Math.min(1, 1 - px / bx.approachDurationMs) : 1,
            fx = (bx.approachDurationMs - px) / 1e3,
            cx = bx.phase + .25 * Math.sin(1.7 * fx + bx.phase),
            vx = Math.min(bx.approachDurationMs / 3e3 * 2.8, Fx) * (1 - Zx) * (1 + .15 * Math.sin(2.1 * fx + bx.phase)),
            dx = Math.min(1, 4 * (1 - Zx)),
            Yx = (.45 * Math.sin(4.1 * fx + bx.phase) + .18 * Math.sin(9.7 * fx + 2 * bx.phase)) * dx,
            qx = lx[0] + Math.cos(cx) * vx - Math.sin(cx) * Yx,
            hx = Math.ceil(bx.surfaceY),
            nx = lx[2] + Math.sin(cx) * vx + Math.cos(cx) * Yx,
            {
              fishAt: ox,
              bubblesAt: Lx
            } = bx;
          ox[0] = Lx[0] = qx, ox[1] = hx + zx, Lx[1] = hx + kx, ox[2] = Lx[2] = nx, bx.fish ??= gx.createParticles(wx, {
            pos: ox
          }), bx.fish.moveTo(ox), bx.fish.emit(1), bx.bubbles ??= gx.createParticles(Nx, {
            pos: Lx,
            half: sx
          }), bx.bubbles.moveTo(Lx), bx.bubbles.setEmitRate(ax + 32 * (.5 + .5 * Math.sin(9 * fx + bx.phase)) ** 4 + 13 * Zx)
        }
      }
      return {
        onCreate(xx) {
          gx = xx
        },
        onAfterRender() {
          gx && Px(gx)
        },
        onClose() {
          for (const xx of px.values()) Zx(xx);
          px.clear(), gx = null
        },
        onReceivedMessageFromServer(xx, gx) {
          if (xx !== bx.r) return;
          const {
            hookId: Px,
            waiting: Ux
          } = gx;
          if (Ux) px.has(Px) || px.set(Px, {
            bubbles: null,
            fish: null,
            fishAt: [0, 0, 0],
            bubblesAt: [0, 0, 0],
            biteAt: performance.now() + Ux.remainingMs,
            approachDurationMs: Ux.durationMs,
            surfaceY: Ux.surfaceY,
            phase: Math.random() * Math.PI * 2
          });
          else {
            const xx = px.get(Px);
            xx && Zx(xx), px.delete(Px)
          }
        }
      }
    }
    var vx = gx(6892),
      dx = gx(6878);

    function Yx(xx) {
      let px, gx = null,
        Zx = null;
      const Px = () => {
        var xx;
        null === (xx = Zx) || void 0 === xx || xx(), Zx = null
      };
      return {
        onCreate(Zx) {
          px = Zx, gx = px.getClientOption(xx, "dialogue")
        },
        onAfterRender() {
          if (!px) return;
          const Ux = px.getClientOption(xx, "dialogue");
          if (Ux === gx) return;
          if (gx = Ux, Px(), !Ux || !1 === Ux.animateIn) return;
          const {
            plan: bx,
            synth: Fx
          } = (0, dx.e)(Ux);
          Fx && (Zx = (0, vx.e)(Fx, bx.blips))
        },
        onClose: Px
      }
    }
    var qx = gx(42206);
    const hx = [
        [-.3125, -.25],
        [.3125, -.25],
        [.3125, .25],
        [-.3125, .25]
      ],
      nx = [0, 1 / 3, 1, 1 / 3, 1, 0, 0, 0],
      ox = [0, 1, 2, 0, 2, 3];

    function Lx(xx, px, gx) {
      var Zx;
      let [Px, Ux, bx] = px;
      if (xx.hasPackModel("Furnace")) return null;
      const Fx = ((null !== (Zx = xx.getMetaInfo(gx).rot) && void 0 !== Zx ? Zx : 1) - 1) * Math.PI / 2,
        fx = Math.PI + Fx,
        zx = Math.cos(fx),
        kx = Math.sin(fx),
        sx = [];
      for (const [Nx, lx] of hx) sx.push(Nx * zx, lx, -Nx * kx);
      const ax = {
          positions: sx,
          indices: ox,
          uvs: nx
        },
        wx = [Px + .5 + .51 * Math.sin(Fx), Ux + .375, bx + .5 + .51 * Math.cos(Fx)];
      return xx.createGameMesh(ax, {
        kind: "furnaceFire"
      }, wx)
    }

    function Tx(xx) {
      return Math.floor(xx / 200) % 3
    }

    function Cx(xx, px, gx) {
      xx.setGameMesh(px, {
        uvOffset: [0, gx / 3]
      })
    }
    const Hx = [.12, .025, .12],
      Bx = [{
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
          blendMode: Ux.g.Standard,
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
          blendMode: Ux.g.Add,
          soft: !1
        },
        perSecond: 6
      }];
    class ex {
      constructor() {
        this.puffers = null, this.smokes = [], this.renderFrame = 0, this.shownFireFrame = -1, this.centre = [0, 0, 0]
      }
      start(xx, px) {
        const gx = xx.getBlockId(px[0], px[1], px[2]);
        if ("Furnace" !== xx.getMetaInfo(gx).rootName) return;
        const Zx = performance.now();
        let Px = this.smokes.find((xx => xx.pos[0] === px[0] && xx.pos[1] === px[1] && xx.pos[2] === px[2] && xx.Fk === gx));
        if (Px || (Px = {
            pos: [px[0], px[1], px[2]],
            Fk: gx,
            endMs: Zx,
            lastBurstMs: -1 / 0,
            pending: new Array(Bx.length).fill(0),
            fire: Lx(xx, px, gx)
          }, this.smokes.push(Px), null !== Px.fire && (Cx(xx, Px.fire, Tx(Zx)), this.shownFireFrame = -1)), Px.endMs = Zx + 6e3, this.smokes.length > 4) {
          const px = this.smokes.reduce(((xx, px) => px.endMs < xx.endMs ? px : xx));
          Xx(xx, px), this.smokes.splice(this.smokes.indexOf(px), 1)
        }
        Zx - Px.lastBurstMs >= 300 && (Px.lastBurstMs = Zx, Bx.forEach(((xx, px) => {
          Px.pending[px] += xx.style.count
        })))
      }
      onAfterRender(xx, px) {
        if (0 === this.smokes.length) return;
        this.renderFrame++;
        const gx = performance.now();
        this.smokes = this.smokes.filter((px => {
          const [Zx, Px, Ux] = px.pos, bx = gx < px.endMs && xx.getBlockId(Zx, Px, Ux) === px.Fk;
          return bx || Xx(xx, px), bx
        }));
        const Zx = Tx(gx);
        if (Zx !== this.shownFireFrame) {
          this.shownFireFrame = Zx;
          for (const px of this.smokes) null !== px.fire && Cx(xx, px.fire, Zx)
        }
        if (!xx.particlesEnabled()) {
          for (const xx of this.smokes) xx.pending.fill(0);
          return
        }
        const Px = Math.min(px, 250) / 1e3;
        for (const Ux of this.smokes) {
          const [px, Zx, bx] = Ux.pos;
          if (0 !== xx.getBlockId(px, Zx + 1, bx)) {
            Ux.pending.fill(0);
            continue
          }
          const Fx = (Ux.endMs - gx) / 6e3,
            fx = this.centre;
          fx[0] = px + .5, fx[1] = Zx + 1.275, fx[2] = bx + .5, Bx.forEach(((px, gx) => {
            Ux.pending[gx] += px.perSecond * Fx * Px;
            const Zx = Math.floor(Ux.pending[gx]);
            Zx > 0 && this.emit(xx, gx, fx, Zx) && (Ux.pending[gx] -= Zx)
          }))
        }
      }
      dispose(xx) {
        for (const gx of this.smokes) Xx(xx, gx);
        this.smokes = [];
        for (const gx of null !== (px = this.puffers) && void 0 !== px ? px : []) {
          var px;
          gx.dispose()
        }
        this.puffers = null
      }
      emit(xx, px, gx, Zx) {
        return this.puffers ??= Bx.map((xx => {
          let {
            style: px,
            perSecond: gx
          } = xx;
          const Zx = (px.count / .3 + gx) * px.life[1];
          return new qx.e(px, Math.ceil(4 * Zx), Hx)
        })), this.puffers[px].emit(xx, gx, this.renderFrame, Zx)
      }
    }

    function Xx(xx, px) {
      null !== px.fire && (xx.disposeGameMesh(px.fire), px.fire = null)
    }

    function yx() {
      let xx;
      const px = new ex;
      return {
        onCreate(px) {
          xx = px
        },
        onReceivedMessageFromServer(gx, Zx) {
          gx === bx.t && px.start(xx, Zx)
        },
        onAfterRender(gx) {
          px.onAfterRender(xx, gx)
        },
        onClose() {
          px.dispose(xx)
        }
      }
    }
    var Dx = gx(909),
      Jx = gx(40861),
      Qx = gx(42876),
      Kx = gx(42889);
    class Wx {
      constructor(xx, px, gx) {
        this.api = xx, this.wearer = px, this.name = gx, this.model = null, this.madeFrom = null, this.perchedWith = null, this.motion = new Qx.e, this.trail = void 0, this.trailAllowed = !1, this.shown = !1, this.raised = 0, this.rise = 0, this.trail = new tx(xx)
      }
      update(xx) {
        var px;
        const gx = (0, Jx.k)(this.name);
        if (!gx) return void this.dispose();
        if (!this.madeFrom || this.madeFrom.model === gx.model && this.madeFrom.scale === gx.scale || this.freeModel(), !this.model && (this.model = this.api.createCosmeticModel(gx.model, gx.scale), this.madeFrom = gx, !this.model)) return this.trail.stop(), void this.raiseNametag(0);
        if (!(xx.drawn && !xx.ownFirstPerson)) return this.trail.update(this.trailOf(gx), null, 0), this.setShown(!1), this.raiseNametag(0), void this.motion.reset();
        const Zx = this.motion.step({
          dt: xx.dt,
          feet: xx.feet,
          heading: xx.heading,
          headTopY: xx.headTopY + this.rise,
          tuning: gx,
          timeS: xx.timeS
        });
        this.model.setPose(Zx.pos, Zx.yaw + Math.PI), this.model.setClip(null !== (px = Zx.clip) && void 0 !== px ? px : null);
        const Px = Zx.seated ? gx : null;
        Px !== this.perchedWith && (this.perchedWith = Px, this.setPerch()), this.setShown(!0), this.raiseNametag(gx.nametagRaise + this.rise), this.trail.update(this.trailOf(gx), "flying" === Zx.mode && Zx.moving ? Zx.pos : null, Zx.yaw)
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
        var px;
        return this.trailAllowed && null !== (px = xx.trail) && void 0 !== px ? px : null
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
        const px = this.perchedWith;
        var gx;
        if (!px) return void(null === (gx = this.model) || void 0 === gx || gx.setPerch(null));
        const [Zx, Px, Ux] = px.perchOffset;
        null === (xx = this.model) || void 0 === xx || xx.setPerch({
          FP: this.wearer,
          offset: [Zx, Px + this.rise, Ux],
          yaw: px.yawOffset
        })
      }
      setShown(xx) {
        this.model && xx !== this.shown && (this.shown = xx, this.model.setVisible(xx))
      }
    }
    class tx {
      constructor(xx) {
        this.api = xx, this.particles = null, this.madeFrom = null, this.half = [0, 0, 0], this.emitting = !1, this.centre = [0, 0, 0]
      }
      update(xx, px, gx) {
        if (xx !== this.madeFrom && this.stop(), !xx) return;
        if (px) {
          const {
            centre: Zx
          } = this;
          if ((0, Qx.o)(Zx, px, xx.offset, Math.sin(gx), Math.cos(gx)), this.particles) this.particles.moveTo(Zx, this.half);
          else {
            const px = (0, Kx.e)(xx);
            this.half = px.half, this.particles = this.api.createParticles(px.opts, {
              pos: Zx,
              half: px.half
            }), this.madeFrom = xx, this.emitting = !0
          }
        }
        const Zx = null !== px;
        this.particles && Zx !== this.emitting && (this.emitting = Zx, this.particles.setEmitRate(Zx ? xx.particles.emitRate : 0))
      }
      stop() {
        var xx;
        null === (xx = this.particles) || void 0 === xx || xx.stop(), this.particles = null, this.madeFrom = null
      }
    }
    class Ox {
      constructor(xx, px) {
        this.name = px, this.particles = void 0, this.particles = new tx(xx)
      }
      update(xx) {
        const px = (0, Jx.h)(this.name),
          gx = null !== px && (xx.ownFirstPerson ? px.ownInFirstPerson : xx.drawn);
        this.particles.update(px, gx ? xx.feet : null, xx.heading)
      }
      stop() {
        this.particles.stop()
      }
    }
    const Vx = .25,
      Mx = 48,
      Gx = 4,
      Sx = 24,
      ux = 12,
      ix = 12,
      rx = .6,
      mx = 1 / Dx.f.playerEyeToHeightRatio;

    function Ex(xx, px, gx) {
      const Zx = xx.filter((xx => xx[px] <= Mx));
      return Zx.sort(((xx, gx) => xx[px] - gx[px])), new Set(Zx.slice(0, gx).map((xx => xx.id)))
    }

    function jx() {
      let xx;
      const px = new Map;
      let gx = 0,
        Zx = 0;
      const Px = [0, 0, 0],
        Ux = {
          feet: Px,
          heading: 0,
          headTopY: 0,
          drawn: !1,
          ownFirstPerson: !1,
          dt: 0,
          timeS: 0
        };

      function bx(xx) {
        var px, gx;
        null === (px = xx.pet) || void 0 === px || px.dispose(), null === (gx = xx.aura) || void 0 === gx || gx.stop()
      }

      function Fx(px, gx) {
        var Zx, bx;
        const {
          id: Fx
        } = px, fx = xx.readDrawnPosition(Fx, Px) ? xx.getDrawnHeading(Fx) : null, zx = null === fx ? null : xx.getDrawnEyeHeight(Fx);
        if (null === fx || null === zx) Ux.drawn = !1, Ux.ownFirstPerson = !1;
        else {
          const px = gx.cameraPosition;
          Ux.heading = fx, Ux.headTopY = Px[1] + zx * mx, Ux.drawn = xx.isAlive(Fx) && xx.isEntityDrawn(Fx), Ux.ownFirstPerson = xx.isLocalPlayer(Fx) && xx.isAlive(Fx) && Math.hypot(px[0] - Px[0], px[1] - Px[1] - zx, px[2] - Px[2]) < rx
        }
        null === (Zx = px.pet) || void 0 === Zx || Zx.update(Ux), null === (bx = px.aura) || void 0 === bx || bx.update(Ux)
      }
      return {
        onCreate(px) {
          xx = px
        },
        onAfterRender(fx, zx) {
          const kx = fx / 1e3;
          Zx += kx, gx -= kx, gx <= 0 && (gx = Vx, function(gx) {
            const Zx = [];
            for (const bx of xx.getPlayerIds()) {
              const Ux = xx.getPlayerCosmetics(bx);
              if (!Ux) continue;
              const Fx = void 0 !== Ux.pet && (0, Jx.k)(Ux.pet) ? Ux.pet : null,
                fx = void 0 !== Ux.aura && (0, Jx.h)(Ux.aura) ? Ux.aura : null;
              if (null === Fx && null === fx || !xx.readDrawnPosition(bx, Px)) continue;
              const zx = Math.hypot(Px[0] - gx[0], Px[1] - gx[1], Px[2] - gx[2]),
                kx = px.get(bx);
              Zx.push({
                id: bx,
                pet: Fx,
                aura: fx,
                rise: null === Fx ? 0 : (0, Qx.g)(Ux, (px => xx.isArmourPartWorn(bx, px))),
                petDist: null === Fx ? 1 / 0 : zx - (null !== kx && void 0 !== kx && kx.pet ? Gx : 0),
                auraDist: null === fx ? 1 / 0 : zx - (null !== kx && void 0 !== kx && kx.aura ? Gx : 0)
              })
            }
            const Ux = Ex(Zx, "petDist", Sx),
              Fx = xx.particlesEnabled(),
              fx = Fx ? Ex(Zx, "auraDist", ux) : new Set,
              zx = Fx ? Ex(Zx.filter((xx => {
                var px;
                return null !== xx.pet && Ux.has(xx.id) && void 0 !== (null === (px = (0, Jx.k)(xx.pet)) || void 0 === px ? void 0 : px.trail)
              })), "petDist", ix) : new Set,
              kx = new Set;
            for (const {
                id: Px,
                pet: bx,
                aura: dx,
                rise: Yx
              }
              of Zx) {
              var sx, ax, wx, Nx, lx;
              const gx = null !== (sx = px.get(Px)) && void 0 !== sx ? sx : {
                  id: Px,
                  pet: null,
                  aura: null
                },
                Zx = Ux.has(Px) ? bx : null,
                Fx = fx.has(Px) ? dx : null;
              var Ix, cx, vx;
              (null === (ax = gx.pet) || void 0 === ax ? void 0 : ax.name) !== Zx ? (null === (Ix = gx.pet) || void 0 === Ix || Ix.dispose(), gx.pet = null === Zx ? null : new Wx(xx, Px, Zx)) : null === (cx = gx.pet) || void 0 === cx || cx.refreshNametag(), null === (wx = gx.pet) || void 0 === wx || wx.wearOver(Yx), null === (Nx = gx.pet) || void 0 === Nx || Nx.allowTrail(zx.has(Px)), (null === (lx = gx.aura) || void 0 === lx ? void 0 : lx.name) !== Fx && (null === (vx = gx.aura) || void 0 === vx || vx.stop(), gx.aura = null === Fx ? null : new Ox(xx, Fx)), (gx.pet || gx.aura) && (px.set(Px, gx), kx.add(Px))
            }
            for (const [xx, Px] of px) kx.has(xx) || (bx(Px), px.delete(xx))
          }(zx.cameraPosition)), Ux.dt = kx, Ux.timeS = Zx;
          for (const xx of px.values()) Fx(xx, zx)
        },
        onClose() {
          for (const xx of px.values()) bx(xx);
          px.clear()
        }
      }
    }
    var Rx = gx(11081);
    const Ax = "skyblockLoot",
      xp = "autoPickupClick";
    var pp = gx(2055);

    function gp(xx, px) {
      return [{
        timeFraction: 0,
        minColor: [255 * xx[0], 255 * xx[1], 255 * xx[2], 1],
        maxColor: [255 * px[0], 255 * px[1], 255 * px[2], 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }]
    }
    const Zp = [0, 0, 0],
      Pp = {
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
        dir1: Zp,
        dir2: Zp,
        blendMode: Ux.g.OneOne
      },
      Up = {
        ...Pp,
        colorGradients: gp([1, .88, .38], [1, .65, .15])
      },
      bp = {
        ...Pp,
        colorGradients: gp([.55, .95, 1], [.9, 1, 1])
      },
      Fp = [.5, .5, .5],
      fp = {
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
        colorGradients: gp([1, .12, .12], [1, .35, .2]),
        blendMode: Ux.g.OneOne
      };
    class zp {
      constructor() {
        this.drops = new Map
      }
      Ls(xx, px) {
        if ("overflowFlash" === px.kind) {
          const [gx, Zx, Px] = px.position, Ux = xx.createParticles(fp, {
            pos: [gx, Zx, Px],
            half: Fp
          });
          return Ux.emit(18), void Ux.stop()
        }
        this.drops.has(px.itemId) || this.drops.set(px.itemId, {
          owner: px.owner,
          cosmetic: px.cosmetic,
          pickupDelayCleared: !1,
          seen: !1,
          markedAt: performance.now(),
          lastMovingAt: 0,
          lastPosition: [0, 0, 0],
          particles: null
        })
      }
      Hs(xx) {
        if (0 === this.drops.size) return;
        const px = performance.now(),
          gx = xx.getCameraPosition();
        let Zx = 0;
        for (const Ux of this.drops.values()) null !== Ux.particles && Zx++;
        for (const [Ux, bx] of this.drops) {
          const Fx = xx.getPositionView(Ux);
          if (null === Fx) {
            var Px;
            if (bx.seen || px - bx.markedAt > 5e3) null !== bx.particles && Zx--, null === (Px = bx.particles) || void 0 === Px || Px.stop(), this.drops.delete(Ux);
            continue
          }
          bx.cosmetic || !xx.isLocalPlayer(bx.owner) || bx.pickupDelayCleared || (xx.clearPickupDelay(Ux), bx.pickupDelayCleared = !0);
          const fx = bx.lastPosition,
            zx = bx.seen && (Fx[0] - fx[0]) ** 2 + (Fx[1] - fx[1]) ** 2 + (Fx[2] - fx[2]) ** 2 > 4e-4,
            kx = (Fx[0] - gx[0]) ** 2 + (Fx[1] - gx[1]) ** 2 + (Fx[2] - gx[2]) ** 2 < 2025;
          bx.seen = !0, fx[0] = Fx[0], fx[1] = Fx[1], fx[2] = Fx[2], zx && (bx.lastMovingAt = px), null !== bx.particles && (!kx || px - bx.lastMovingAt > 500) && (bx.particles.stop(), bx.particles = null, Zx--), zx && kx && null === bx.particles && Zx < 32 && (bx.particles = xx.createParticles(bx.cosmetic ? bp : Up, {
            pos: Fx
          }), Zx++), null !== bx.particles && (bx.particles.moveTo(Fx), bx.particles.setEmitRate(zx ? 12 : 0)), !zx && null === bx.particles && px - Math.max(bx.lastMovingAt, bx.markedAt) > 2e3 && this.drops.delete(Ux)
        }
      }
      dispose() {
        for (const px of this.drops.values()) {
          var xx;
          null === (xx = px.particles) || void 0 === xx || xx.stop()
        }
        this.drops.clear()
      }
    }
    const kp = new Set;

    function sp() {
      let xx;
      const px = new zp;
      return {
        onCreate(px) {
          xx = px
        },
        onReceivedMessageFromServer(gx, Zx) {
          if (gx === Ax) px.Ls(xx, Zx);
          else if (gx === xp) {
            const xx = Zx,
              px = `${xx.id}|${xx.value}`;
            kp.has(px) || (kp.add(px), (0, pp.g)({
              id: xx.id,
              value: xx.value
            }))
          }
        },
        Hs() {
          px.Hs(xx)
        },
        onClose() {
          px.dispose()
        }
      }
    }
    var ap = gx(42203),
      wp = gx(40463);
    const Np = "worldBuilderSelection";
    var lp = gx(41687),
      Ip = gx(42174);
    const cp = .06,
      vp = .02,
      dp = {
        rgb: [1, 1, 1],
        alpha: .8,
        onTop: !0
      },
      Yp = {
        rgb: [1, 1, 1],
        alpha: .06
      },
      qp = (lp.k + vp) / lp.k,
      hp = (0, lp.e)().map((xx => {
        let [px, gx, Zx, Px, Ux, bx] = xx;
        return [px * qp, gx * qp, Zx * qp, Px * qp, Ux * qp, bx * qp]
      })),
      np = [{
        rgb: [1, .45, .35],
        alpha: lp.n
      }, {
        rgb: [.35, .65, 1],
        alpha: lp.n
      }];

    function op() {
      let xx, px = [];
      const gx = [null, null];

      function Px(px, Zx) {
        const Px = gx[px];
        null !== Px ? xx.setGameMesh(Px, Zx ? {
          anchor: Zx,
          visible: !0
        } : {
          visible: !1
        }) : Zx && (gx[px] = (0, Ip.r)(xx, hp, np[px], Zx))
      }
      return {
        onCreate(px) {
          xx = px
        },
        onReceivedMessageFromServer(gx, Ux) {
          gx === Np && function(gx) {
            let [Ux, bx] = gx;
            for (const Zx of px) xx.disposeGameMesh(Zx);
            if (px = [], Ux && bx) {
              const {
                low: gx,
                high: Px
              } = (0, Zx.gc)(Ux, bx), Fx = [Px[0] + 1, Px[1] + 1, Px[2] + 1], fx = [(gx[0] + Fx[0]) / 2, (gx[1] + Fx[1]) / 2, (gx[2] + Fx[2]) / 2], zx = [Fx[0] - gx[0] + 2 * vp, Fx[1] - gx[1] + 2 * vp, Fx[2] - gx[2] + 2 * vp];
              px = [(0, Ip.o)(xx, [
                [fx, zx]
              ], Yp), (0, Ip.o)(xx, (0, Ip.v)(gx, Fx, cp), dp)]
            }
            Px(0, Ux), Px(1, (0, wp.d)(Ux, bx) ? null : bx)
          }(Ux)
        }
      }
    }

    function Lp(xx, px, gx, Zx) {
      return {
        cosmeticCompanions: jx(),
        dialogue: Yx(Zx.localPlayerId),
        fishing: cx(Zx.localPlayerId),
        furnaceSmoke: yx(),
        ironChest: Px(),
        lavaParticles: (0, ap.c)(Zx.localPlayerId),
        localBlockBroken: (0, Rx.d)(),
        magnetLoot: sp(),
        worldBuilderSelection: op()
      }
    }

    function Tp(xx, px) {
      for (const Px of [xx, ...null !== px && void 0 !== px ? px : []]) try {
        var gx;
        null === Px || void 0 === Px || null === (gx = Px.onClose) || void 0 === gx || gx.call(Px)
      } catch (Zx) {
        console.error("Error in client onClose callback", Zx)
      }
    }
  },
  42174: (xx, px, gx) => {
    gx.d(px, {
      d: () => fx,
      f: () => bx,
      i: () => Fx,
      k: () => zx,
      o: () => sx,
      r: () => ax,
      v: () => kx
    });
    const Zx = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      Px = [0, 1, 2, 0, 2, 3],
      Ux = [4, 5];

    function bx(xx, px, gx, Zx, Px) {
      for (let bx = 0; bx < 6; bx++) Ux.includes(bx) === Px && wx(xx, px, gx, Zx, bx)
    }

    function Fx(xx, px, gx, Zx) {
      for (let Px = 0; Px < 6; Px++) wx(xx, px, gx, Zx, Px)
    }

    function fx(xx, px, gx, Zx, Px) {
      for (let Ux = 0; Ux < 3; Ux++) {
        const [bx, fx] = [(Ux + 1) % 3, (Ux + 2) % 3];
        for (const zx of [-1, 1])
          for (const kx of [-1, 1]) {
            const sx = [gx[0], gx[1], gx[2]];
            sx[bx] += zx * Zx[bx] / 2, sx[fx] += kx * Zx[fx] / 2;
            const ax = [Px, Px, Px];
            ax[Ux] = Zx[Ux] + Px, Fx(xx, px, sx, ax)
          }
      }
    }

    function zx(xx, px, gx, Ux, bx) {
      for (let Fx = 0; Fx < 6; Fx++)
        for (const fx of [0, 1]) {
          const [zx, kx, sx] = [fx + 2, fx + 1, (fx + 3) % 4], ax = xx.length / 3;
          for (const [px, Px] of [
              [fx, kx],
              [zx, kx],
              [zx, sx],
              [fx, sx]
            ])
            for (let fx = 0; fx < 3; fx++) {
              const zx = Zx[3 * (4 * Fx + px) + fx],
                kx = Zx[3 * (4 * Fx + Px) + fx];
              xx.push((zx + (kx - zx) * bx) * Ux / 2 + gx[fx])
            }
          for (const xx of Px) px.push(ax + xx)
        }
    }

    function kx(xx, px, gx) {
      const Zx = [px[0] - xx[0], px[1] - xx[1], px[2] - xx[2]],
        Px = [(xx[0] + px[0]) / 2, (xx[1] + px[1]) / 2, (xx[2] + px[2]) / 2],
        Ux = [];
      for (let bx = 0; bx < 3; bx++) {
        const Fx = (bx + 1) % 3,
          fx = (bx + 2) % 3;
        for (const zx of [xx[Fx], px[Fx]])
          for (const kx of [xx[fx], px[fx]]) {
            const xx = [0, 0, 0],
              px = [gx, gx, gx];
            xx[bx] = Px[bx], px[bx] = Zx[bx] + gx, xx[Fx] = zx, xx[fx] = kx, Ux.push([xx, px])
          }
      }
      return Ux
    }

    function sx(xx, px, gx) {
      const Zx = px[0][0],
        Px = [],
        Ux = [];
      for (const [bx, fx] of px) Fx(Px, Ux, [bx[0] - Zx[0], bx[1] - Zx[1], bx[2] - Zx[2]], fx);
      return xx.createGameMesh({
        positions: Px,
        indices: Ux
      }, gx, Zx)
    }

    function ax(xx, px, gx, Zx) {
      const Px = [],
        Ux = [];
      for (const [bx, fx, zx, kx, sx, ax] of px) Fx(Px, Ux, [kx + .5, sx + .5, ax + .5], [bx, fx, zx]);
      return xx.createGameMesh({
        positions: Px,
        indices: Ux
      }, gx, Zx)
    }

    function wx(xx, px, gx, Ux, bx) {
      let [Fx, fx, zx] = gx, [kx, sx, ax] = Ux;
      const wx = xx.length / 3;
      for (let Px = 4 * bx; Px < 4 * bx + 4; Px++) xx.push(Zx[3 * Px] * kx / 2 + Fx, Zx[3 * Px + 1] * sx / 2 + fx, Zx[3 * Px + 2] * ax / 2 + zx);
      for (const Zx of Px) px.push(wx + Zx)
    }
  },
  42203: (xx, px, gx) => {
    gx.d(px, {
      c: () => Gx
    });
    var Zx = gx(959),
      Px = gx(110),
      Ux = gx(3595),
      bx = gx(41396),
      Fx = gx(42206),
      fx = gx(909),
      zx = gx(39782),
      kx = gx(32);
    const sx = [.5, .75],
      ax = [.9, 1.1],
      wx = fx.f.hc * fx.f.playerEyeToHeightRatio;
    class Nx {
      constructor(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ix;
        this.localPlayerId = xx, this.ambientLoops = px, this.loops = [null, null], this.levels = [0, 0], this.volumeWatch = null, this.adWatch = null, this.placed = [
          [0, 0, 0],
          [0, 0, 0]
        ], this.ear = [0, 0, 0], this.upStretch = 1, this.downStretch = 1, this.nearest = [0, 0, 0], this.nearestSq = 1 / 0, this.nearestCell = [0, 0, 0], this.nearestId = 0, this.firstCell = [0, 0, 0], this.firstId = 0, this.secondCell = [0, 0, 0], this.secondId = 0, this.second = [0, 0, 0], this.popAt = [0, 0, 0], this.popSettings = {
          Jx: this.popAt,
          maxHearDist: 6,
          refDistance: 2
        }, this.loopsOn = !0, this.relevel = () => {
          var xx, px;
          null === (xx = this.loops[0]) || void 0 === xx || xx.setRelativeVolume(this.levels[0]), null === (px = this.loops[1]) || void 0 === px || px.setRelativeVolume(this.levels[1])
        }
      }
      beginSweep(xx, px, gx) {
        dx(this.ear, xx[0], xx[1] + wx, xx[2]), this.downStretch = Math.max(1, 9 / Math.max(this.ear[1] - px, .001)), this.upStretch = Math.max(1, 9 / Math.max(gx + 2 - this.ear[1], .001)), this.nearestSq = 1 / 0, this.loopsOn = this.ambientLoops()
      }
      offer(xx, px, gx, Zx) {
        if (!this.loopsOn) return;
        const Px = this.earSq(xx + .5, px + 1, gx + .5);
        Px < this.nearestSq && (this.nearestSq = Px, dx(this.nearest, xx + .5, px + 1, gx + .5), dx(this.nearestCell, xx, px, gx), this.nearestId = Zx)
      }
      endSweep(xx, px, gx) {
        !this.loopsOn || this.nearestSq >= 81 ? this.stop() : (this.loops[1] && cx(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[1]) < cx(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[0]) && (this.loops.reverse(), this.placed.reverse(), this.levels.reverse(), vx(this.secondCell, this.firstCell), this.secondId = this.firstId, vx(this.second, this.placed[1])), this.place(xx, 0, this.nearest), vx(this.firstCell, this.nearestCell), this.firstId = this.nearestId, this.pickSecond(xx, px, gx) ? this.place(xx, 1, this.second) : this.stopLoop(1))
      }
      pop(xx, px) {
        var gx;
        if (cx(px[0], px[1], px[2], this.ear) > 36) return;
        const Zx = (0, zx.g)("lavaPop");
        Zx && (vx(this.popAt, px), null === (gx = xx.playSound(this.localPlayerId, Zx, Yx(sx), Yx(ax), this.popSettings)) || void 0 === gx || gx.setPannerAttr(lx))
      }
      loopAt(xx) {
        return this.loops[xx] ? this.placed[xx] : null
      }
      stop() {
        this.stopLoop(0), this.stopLoop(1), this.volumeWatch && (kx.m.unsubscribe(this.volumeWatch), this.volumeWatch = null), this.adWatch && (kx.m.unsubscribe(this.adWatch), this.adWatch = null)
      }
      pickSecond(xx, px, gx) {
        let {
          xs: Zx,
          ys: Px,
          zs: Ux,
          blockIds: bx
        } = px, Fx = -1, fx = 81;
        for (let lx = 0; lx < gx; lx++) {
          const xx = Zx[lx] + .5,
            px = Px[lx] + 1,
            gx = Ux[lx] + .5;
          if (cx(xx, px, gx, this.nearest) < 25) continue;
          const bx = this.earSq(xx, px, gx);
          bx < fx && (fx = bx, Fx = lx)
        }
        const [zx, kx, sx] = this.secondCell, [ax, wx, Nx] = this.second;
        return !!(this.loops[1] && xx.getBlockId(zx, kx, sx) === this.secondId && 0 === xx.getBlockId(zx, kx + 1, sx) && cx(ax, wx, Nx, this.nearest) >= 25 && Math.sqrt(this.earSq(ax, wx, Nx)) < Math.min(9, Math.sqrt(fx) + 2)) || !(Fx < 0) && (dx(this.secondCell, Zx[Fx], Px[Fx], Ux[Fx]), this.secondId = bx[Fx], dx(this.second, Zx[Fx] + .5, Px[Fx] + 1, Ux[Fx] + .5), !0)
      }
      place(xx, px, gx) {
        const Zx = Math.sqrt(this.earSq(gx[0], gx[1], gx[2])),
          Px = Math.max(0, Math.min(1, (9 - Zx) / 5)),
          Ux = Math.sqrt(cx(gx[0], gx[1] + wx, gx[2], this.ear)),
          bx = .6 * Px * Math.min(1, 4 / Ux);
        vx(this.placed[px], gx);
        const Fx = this.loops[px];
        Fx ? Math.abs(bx - this.levels[px]) > .002 && (this.levels[px] = bx, Fx.setRelativeVolume(bx)) : (this.levels[px] = bx, this.loops[px] = xx.playSound(this.localPlayerId, "lavaNear", bx, 1, void 0, !0), this.volumeWatch ??= kx.m.subscribe("appManagerUpdated|soundVolume", this.relevel), this.adWatch ??= kx.m.subscribe("appManagerUpdated|soundOnFromAd", this.relevel))
      }
      earSq(xx, px, gx) {
        const Zx = px - this.ear[1];
        return (xx - this.ear[0]) ** 2 + (Zx * (Zx > 0 ? this.upStretch : this.downStretch)) ** 2 + (gx - this.ear[2]) ** 2
      }
      stopLoop(xx) {
        var px;
        null === (px = this.loops[xx]) || void 0 === px || px.stop(), this.loops[xx] = null
      }
    }
    const lx = {
      panningModel: "equalpower",
      refDistance: 2
    };

    function Ix() {
      return !0
    }

    function cx(xx, px, gx, Zx) {
      return (xx - Zx[0]) ** 2 + (px - Zx[1]) ** 2 + (gx - Zx[2]) ** 2
    }

    function vx(xx, px) {
      xx[0] = px[0], xx[1] = px[1], xx[2] = px[2]
    }

    function dx(xx, px, gx, Zx) {
      xx[0] = px, xx[1] = gx, xx[2] = Zx
    }

    function Yx(xx) {
      let [px, gx] = xx;
      return px + Math.random() * (gx - px)
    }
    const qx = 17,
      hx = Math.ceil(4.25),
      nx = 64,
      ox = 6 - .3 * Math.SQRT2,
      Lx = {
        colours: [
          [255, 205, 95],
          [255, 120, 35]
        ],
        alpha: 1,
        size: [.05, .09],
        life: [1.2, 2.2],
        power: [.5, 1],
        lift: -.1,
        spread: .3,
        count: 1,
        blendMode: Ux.g.Add,
        soft: !1
      },
      Tx = {
        colours: [
          [255, 185, 60],
          [255, 85, 20]
        ],
        alpha: 1,
        size: [.06, .11],
        life: [.45, .8],
        power: [1.6, 2.6],
        lift: -9,
        spread: .55,
        count: 6,
        blendMode: Ux.g.Add,
        soft: !1
      },
      Cx = {
        colours: [
          [72, 66, 64],
          [46, 43, 43]
        ],
        alpha: [.35, .5],
        size: [.18, .3],
        life: [1.4, 2.2],
        power: [.35, .6],
        lift: .1,
        spread: .15,
        count: 1,
        blendMode: Ux.g.Standard,
        soft: !1,
        texture: "pixel_puff_6"
      },
      Hx = {
        ...Cx,
        size: [.165, .3],
        life: [2.2, 3.4],
        power: [.3, .5],
        lift: .08,
        spread: .12
      },
      Bx = [.45, 0, .45],
      ex = [.04, 0, .04],
      Xx = [.08, 0, .08],
      yx = [.35, 0, .35];

    function Dx(xx, px) {
      return Math.ceil((px * xx.life[1] + 1) * xx.count)
    }
    const Jx = Dx(Lx, 4),
      Qx = Dx(Tx, .5),
      Kx = Dx(Cx, .5),
      Wx = Dx(Hx, .6);

    function tx(xx, px, gx, Zx, Px, Ux, bx) {
      xx.xs[px] = gx, xx.ys[px] = Zx, xx.zs[px] = Px, xx.blockIds[px] = Ux, xx.surfaceYs[px] = bx
    }

    function Ox() {
      return {
        xs: new Int32Array(nx),
        ys: new Int32Array(nx),
        zs: new Int32Array(nx),
        blockIds: new Uint16Array(nx),
        surfaceYs: new Float32Array(nx)
      }
    }
    class Vx {
      constructor(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.localPlayerId = xx, this.sounds = px, this.lava = new Uint8Array(65536), this.fluidColumn = (0, bx.x)(), this.embers = new Fx.e(Lx, Jx, Bx), this.pops = new Fx.e(Tx, Qx, ex), this.popSmoke = new Fx.e(Cx, Kx, Xx), this.smoke = new Fx.e(Hx, Wx, yx), this.live = Ox(), this.count = 0, this.next = Ox(), this.seen = 0, this.nearLive = Ox(), this.nearCount = 0, this.nearNext = Ox(), this.nearSeen = 0, this.ear = [0, 0, 0], this.feetY = 0, this.band = 4, this.x0 = 0, this.y0 = 0, this.z0 = 0, this.lastSweepMs = -1 / 0, this.ids = new Uint16Array(hx * qx), this.heights = new Int32Array(hx * qx), this.emberBudget = 0, this.popBudget = 0, this.smokeBudget = 0, this.frame = 0, this.centre = [0, 0, 0];
        for (const gx of (0, bx.p)("lava")) this.lava[gx] = 1
      }
      get sourceCount() {
        return this.count
      }
      drawNoParticles() {
        this.embers.hide(), this.pops.hide(), this.popSmoke.hide(), this.smoke.hide()
      }
      onAfterRender(xx, px) {
        this.frame++;
        const gx = xx.particlesEnabled();
        if (gx || this.sounds) {
          if (this.band < 4) this.sweepBand(xx);
          else {
            const px = performance.now();
            if (px - this.lastSweepMs >= 500) {
              const gx = xx.getPositionView(this.localPlayerId);
              if (!gx) return void this.reset();
              this.lastSweepMs = px, this.startSweep(gx), this.sweepBand(xx)
            }
          }
          this.emit(xx, Math.min(px, 250) / 1e3, gx)
        } else this.reset()
      }
      dispose() {
        this.embers.dispose(), this.pops.dispose(), this.popSmoke.dispose(), this.smoke.dispose(), this.reset()
      }
      reset() {
        var xx;
        this.count = 0, this.nearCount = 0, this.band = 4, this.lastSweepMs = -1 / 0, this.emberBudget = 0, this.popBudget = 0, this.smokeBudget = 0, null === (xx = this.sounds) || void 0 === xx || xx.stop()
      }
      startSweep(xx) {
        var px;
        this.x0 = Math.floor(xx[0]) - 8, this.y0 = Math.floor(xx[1]) - 5, this.z0 = Math.floor(xx[2]) - 8, this.seen = 0, this.nearSeen = 0, this.ear[0] = xx[0], this.ear[1] = xx[1] + wx, this.ear[2] = xx[2], this.feetY = xx[1], this.band = 0, null === (px = this.sounds) || void 0 === px || px.beginSweep(xx, this.y0, this.y0 + 5 + 3)
      }
      sweepBand(xx) {
        const {
          ids: px,
          heights: gx,
          next: Zx,
          nearNext: Px,
          ear: Ux,
          x0: Fx,
          y0: fx
        } = this, zx = this.z0 + this.band * hx, kx = Math.min(zx + hx, this.z0 + qx), sx = (kx - zx) * qx;
        xx.readColumnTops(Fx, zx, Fx + qx, kx, fx, fx + 5 + 3 + 1, this.lava, px, gx);
        const ax = xx.drawsLoweredFluidTops();
        for (let lx = 0; lx < sx; lx++) {
          var wx;
          const fx = px[lx];
          if (0 === fx) continue;
          const kx = Fx + lx % qx,
            sx = gx[lx],
            Nx = zx + Math.floor(lx / qx);
          if (!xx.isBlockInLoadedChunk(kx, sx + 1, Nx) || 0 !== xx.getBlockId(kx, sx + 1, Nx)) continue;
          null === (wx = this.sounds) || void 0 === wx || wx.offer(kx, sx, Nx, fx), this.seen++;
          const Ix = this.seen <= nx ? this.seen - 1 : Math.floor(Math.random() * this.seen),
            cx = sx + 1 - (ax ? (this.fluidColumn[fx] & bx.e) / 16 : 0);
          Ix < nx && tx(Zx, Ix, kx, sx, Nx, fx, cx);
          const vx = kx + .5 - Ux[0],
            dx = Nx + .5 - Ux[2],
            Yx = Math.max(Math.abs(cx - Ux[1]), Math.abs(cx - this.feetY));
          if (vx * vx + Yx * Yx + dx * dx <= ox * ox) {
            this.nearSeen++;
            const xx = this.nearSeen <= nx ? this.nearSeen - 1 : Math.floor(Math.random() * this.nearSeen);
            xx < nx && tx(Px, xx, kx, sx, Nx, fx, cx)
          }
        }
        var Nx;
        (this.band++, 4 === this.band) && (this.count = Math.min(this.seen, nx), this.next = this.live, this.live = Zx, this.nearCount = Math.min(this.nearSeen, nx), this.nearNext = this.nearLive, this.nearLive = Px, null === (Nx = this.sounds) || void 0 === Nx || Nx.endSweep(xx, Zx, this.count))
      }
      emit(xx, px, gx) {
        const Zx = this.count;
        if (0 === Zx) return this.emberBudget = 0, this.popBudget = 0, void(this.smokeBudget = 0);
        var Px;
        (this.emberBudget = Mx(this.emberBudget, Zx, 3, 4, px), this.popBudget = Mx(this.popBudget, this.nearCount, 14, .5, px), this.smokeBudget = Mx(this.smokeBudget, Zx, 6, .6, px), gx && this.emberBudget >= 1 && this.pickCell(xx, this.live, Zx, 0) && this.embers.emit(xx, this.centre, this.frame) && this.emberBudget--, gx && this.smokeBudget >= 1 && this.pickCell(xx, this.live, Zx, 0) && this.smoke.emit(xx, this.centre, this.frame) && this.smokeBudget--, this.popBudget >= 1 && this.nearCount > 0 && this.pickCell(xx, this.nearLive, this.nearCount, .3) && (!gx || this.pops.emit(xx, this.centre, this.frame))) && (gx && this.popSmoke.emit(xx, this.centre, this.frame), null === (Px = this.sounds) || void 0 === Px || Px.pop(xx, this.centre), this.popBudget--)
      }
      pickCell(xx, px, gx, Zx) {
        const Px = Math.floor(Math.random() * gx),
          Ux = px.xs[Px],
          bx = px.ys[Px],
          Fx = px.zs[Px];
        if (xx.getBlockId(Ux, bx, Fx) !== px.blockIds[Px] || 0 !== xx.getBlockId(Ux, bx + 1, Fx)) return !1;
        const fx = this.centre;
        return fx[0] = Ux + .5 + Zx * (2 * Math.random() - 1), fx[1] = px.surfaceYs[Px], fx[2] = Fx + .5 + Zx * (2 * Math.random() - 1), !0
      }
    }

    function Mx(xx, px, gx, Zx, Px) {
      return Math.min(xx + Math.min(px / gx, Zx) * Px, 2)
    }

    function Gx(xx, px) {
      let gx;
      const Ux = new Vx(xx, new Nx(xx, px));
      return {
        onCreate(xx) {
          gx = xx,
            function() {
              return "undefined" !== typeof window && (xx = (0, Px.isMobile)(), px = (0, Zx.e)(), xx && null !== px && Sx.has(px));
              var xx, px
            }() && Ux.drawNoParticles()
        },
        onAfterRender(xx) {
          Ux.onAfterRender(gx, xx)
        },
        onClose() {
          Ux.dispose()
        }
      }
    }
    const Sx = new Set(["mali_midgard", "powervr_rogue", "adreno_3_5"])
  },
  11081: (xx, px, gx) => {
    gx.d(px, {
      d: () => Ux,
      f: () => Px
    });
    var Zx = gx(32);
    const Px = "localBlockBroken";

    function Ux() {
      return {
        onPlayerChangeBlock(xx, px, gx, Ux, bx, Fx) {
          "Air" === Fx && Zx.m.Ak(Px)
        }
      }
    }
  },
  42206: (xx, px, gx) => {
    gx.d(px, {
      c: () => Zx,
      e: () => Ux
    });
    const Zx = 1 / .6,
      Px = {
        kind: "smokePuff"
      };
    class Ux {
      constructor(xx, px, gx) {
        this.style = xx, this.capacity = px, this.half = gx, this.particles = null, this.lastFrame = -1, this.hidden = !1
      }
      emit(xx, px, gx) {
        let Ux = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        return gx !== this.lastFrame && (this.lastFrame = gx, this.hidden || (this.particles || (this.particles = xx.createParticles(function(xx, px) {
          var gx;
          const [
            [Ux, bx, Fx],
            [fx, zx, kx]
          ] = xx.colours, [sx, ax] = "number" === typeof xx.alpha ? [xx.alpha, xx.alpha] : xx.alpha;
          return {
            texture: null !== (gx = xx.texture) && void 0 !== gx ? gx : xx.soft ? Px : "square_particle",
            capacity: px,
            minLifeTime: xx.life[0] / Zx,
            maxLifeTime: xx.life[1] / Zx,
            minEmitPower: xx.power[0] * Zx,
            maxEmitPower: xx.power[1] * Zx,
            minSize: xx.size[0],
            maxSize: xx.size[1],
            emitRate: 0,
            gravity: [0, xx.lift * Zx * Zx, 0],
            dir1: [-xx.spread, 1, -xx.spread],
            dir2: [xx.spread, 1, xx.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [Ux, bx, Fx, sx],
              maxColor: [fx, zx, kx, ax]
            }, {
              timeFraction: 1,
              minColor: [Ux, bx, Fx, 0],
              maxColor: [fx, zx, kx, 0]
            }],
            blendMode: xx.blendMode
          }
        }(this.style, this.capacity), {
          pos: px,
          half: this.half
        })), this.particles.moveTo(px, this.half), this.particles.emit(Ux)), !0)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var xx;
        null === (xx = this.particles) || void 0 === xx || xx.stop(), this.particles = null
      }
    }
  },
  40463: (xx, px, gx) => {
    function Zx(xx, px) {
      return null === xx || null === px ? xx === px : xx[0] === px[0] && xx[1] === px[1] && xx[2] === px[2]
    }

    function Px(xx) {
      return [xx[0] + .5, xx[1] + .5, xx[2] + .5]
    }
    gx.d(px, {
      c: () => Px,
      d: () => Zx
    })
  },
  41396: (xx, px, gx) => {
    gx.d(px, {
      D: () => ax,
      e: () => Ix,
      i: () => lx,
      l: () => dx,
      p: () => wx,
      r: () => sx,
      u: () => Fx,
      x: () => cx,
      z: () => fx
    });
    var Zx = gx(11744),
      Px = gx(11659);
    const Ux = Zx.m.map((xx => {
        const px = (0, Zx.h)(xx.source, xx.reach).map((xx => Px.i[xx].id)),
          gx = "water" === xx.family;
        return Object.freeze({
          name: xx.kind,
          family: xx.family,
          reach: xx.reach,
          stepTicks: gx ? 5 : 10,
          slopeDistance: gx ? 4 : 2,
          sourceId: Px.i[xx.source].id,
          fallingId: Px.i[(0, Zx.g)(xx.source)].id,
          flowingIds: Object.freeze(px),
          makesSources: gx,
          stillId: Px.i[xx.still].id
        })
      })),
      bx = new Map;
    for (const Yx of Ux) bx.set(Yx.sourceId, Object.freeze({
      kind: Yx,
      state: "source",
      distance: 0
    })), bx.set(Yx.fallingId, Object.freeze({
      kind: Yx,
      state: "falling",
      distance: 0
    })), Yx.flowingIds.forEach(((xx, px) => {
      bx.set(xx, Object.freeze({
        kind: Yx,
        state: "flowing",
        distance: px + 1
      }))
    }));

    function Fx(xx) {
      return Ux.find((px => px.name === xx))
    }

    function fx(xx) {
      return null === xx ? void 0 : bx.get(xx)
    }
    const zx = new Uint8Array(65536);
    for (const [Yx, qx] of bx) zx[Yx] = "source" === qx.state ? 1 : 2;
    const kx = new Map;
    for (const Yx of Ux) kx.set(Yx.stillId, Yx.family);

    function sx(xx) {
      var px, gx;
      return null !== (px = null === (gx = fx(xx)) || void 0 === gx ? void 0 : gx.kind.family) && void 0 !== px ? px : ax(xx)
    }

    function ax(xx) {
      var px;
      return null === xx ? null : null !== (px = kx.get(xx)) && void 0 !== px ? px : null
    }
    Px.i.Obsidian.id, Px.i["Messy Stone"].id;

    function wx(xx) {
      return Ux.filter((px => px.family === xx)).flatMap((xx => [xx.stillId, xx.sourceId, xx.fallingId, ...xx.flowingIds]))
    }
    const Nx = 64,
      lx = 48,
      Ix = 15;

    function cx() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : function() {
        let xx = 0;
        for (const px of Ux) xx = Math.max(xx, px.stillId, px.sourceId, px.fallingId, ...px.flowingIds);
        return xx
      }() + 1;
      const px = new Uint8Array(xx);
      for (const Zx of Ux) {
        const Px = ("water" === Zx.family ? 1 : 2) << 4;
        for (const gx of [Zx.stillId, Zx.sourceId]) gx < xx && (px[gx] = Px);
        for (const Ux of [Zx.fallingId, ...Zx.flowingIds]) Ux < xx && (px[Ux] = Px | Nx | ("flowing" !== (gx = bx.get(Ux)).state ? 0 : 2 + Math.round(12 * gx.distance / gx.kind.reach)))
      }
      var gx;
      return px
    }
    let vx = null;

    function dx() {
      return vx ??= cx(), vx
    }
  },
  6886: (xx, px, gx) => {
    gx.d(px, {
      b: () => Px,
      d: () => Zx,
      g: () => Ux,
      h: () => fx,
      j: () => bx
    });
    const Zx = ["sine", "triangle", "square", "sawtooth"],
      Px = 55,
      Ux = {
        soft: {
          waveform: "sine",
          pitchHz: 300,
          glideSemitones: -.5,
          durationMs: 80,
          attackMs: 6,
          releaseMs: 18,
          lowpassHz: null,
          volume: .6,
          intonation: {
            variationSemitones: 1.2,
            declineSemitones: 1.5,
            questionRiseSemitones: 3.5,
            exclaimLiftSemitones: 1.5
          },
          syllableMs: 60
        },
        regular: {
          waveform: "triangle",
          pitchHz: 195,
          glideSemitones: -.6,
          durationMs: 70,
          attackMs: 2,
          releaseMs: 12,
          lowpassHz: null,
          volume: 1,
          intonation: {
            variationSemitones: 1.5,
            declineSemitones: 2,
            questionRiseSemitones: 4,
            exclaimLiftSemitones: 2
          },
          syllableMs: 52
        },
        dark: {
          waveform: "sawtooth",
          pitchHz: 80,
          glideSemitones: -.6,
          durationMs: 85,
          attackMs: 6,
          releaseMs: 16,
          lowpassHz: 420,
          volume: 1.05,
          intonation: {
            variationSemitones: 1,
            declineSemitones: 3.5,
            questionRiseSemitones: 2.5,
            exclaimLiftSemitones: 1
          },
          syllableMs: 64
        },
        "high-pitched": {
          waveform: "triangle",
          pitchHz: 300,
          glideSemitones: -.8,
          durationMs: 55,
          attackMs: 2,
          releaseMs: 10,
          lowpassHz: null,
          volume: .8,
          intonation: {
            variationSemitones: 2.2,
            declineSemitones: 2,
            questionRiseSemitones: 5,
            exclaimLiftSemitones: 3
          },
          syllableMs: 44
        },
        gruff: {
          waveform: "sawtooth",
          pitchHz: 105,
          glideSemitones: -.8,
          durationMs: 75,
          attackMs: 4,
          releaseMs: 14,
          lowpassHz: 900,
          volume: .85,
          intonation: {
            variationSemitones: 1.2,
            declineSemitones: 3,
            questionRiseSemitones: 3,
            exclaimLiftSemitones: 2
          },
          syllableMs: 58
        },
        lively: {
          waveform: "square",
          pitchHz: 230,
          glideSemitones: .6,
          durationMs: 55,
          attackMs: 2,
          releaseMs: 10,
          lowpassHz: 2400,
          volume: .5,
          intonation: {
            variationSemitones: 2.6,
            declineSemitones: 1.5,
            questionRiseSemitones: 5,
            exclaimLiftSemitones: 3.5
          },
          syllableMs: 44
        },
        posh: {
          waveform: "triangle",
          pitchHz: 175,
          glideSemitones: 1.2,
          durationMs: 90,
          attackMs: 6,
          releaseMs: 20,
          lowpassHz: 2e3,
          volume: 1,
          intonation: {
            variationSemitones: 2,
            declineSemitones: 4,
            questionRiseSemitones: 5,
            exclaimLiftSemitones: 2.5
          },
          syllableMs: 60
        },
        mechanical: {
          waveform: "square",
          pitchHz: 140,
          glideSemitones: 0,
          durationMs: 60,
          attackMs: 0,
          releaseMs: 4,
          lowpassHz: 1400,
          volume: .55,
          intonation: {
            variationSemitones: 0,
            declineSemitones: 0,
            questionRiseSemitones: 0,
            exclaimLiftSemitones: 0
          },
          syllableMs: 62
        }
      };

    function bx(xx) {
      return "string" !== typeof xx ? xx : Object.hasOwn(Ux, xx) ? Ux[xx] : null
    }

    function Fx(xx, px, gx) {
      return Math.min(gx, Math.max(px, xx))
    }

    function fx(xx) {
      const px = Fx(xx.durationMs, 10, 500),
        gx = Fx(xx.attackMs, 0, px),
        {
          intonation: Px
        } = xx;
      return {
        waveform: Zx.includes(xx.waveform) ? xx.waveform : "sine",
        pitchHz: Fx(xx.pitchHz, 20, 4e3),
        glideSemitones: Fx(xx.glideSemitones, -24, 24),
        durationMs: px,
        attackMs: gx,
        releaseMs: Fx(xx.releaseMs, 0, px - gx),
        lowpassHz: null === xx.lowpassHz ? null : Fx(xx.lowpassHz, 20, 2e4),
        volume: Fx(xx.volume, 0, 2),
        intonation: {
          variationSemitones: Fx(Px.variationSemitones, 0, 6),
          declineSemitones: Fx(Px.declineSemitones, 0, 12),
          questionRiseSemitones: Fx(Px.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: Fx(Px.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: Fx(xx.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);